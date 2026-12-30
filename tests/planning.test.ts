import assert from 'node:assert/strict';
import { test } from 'node:test';
import { googleCalendarUrl, interviewIcs } from '../src/lib/calendar.ts';
import { localDay } from '../src/lib/dates.ts';
import { addDays, followUpOn, isFollowUpDue, looksUnanswered, nextDate } from '../src/lib/followUp.ts';
import { parseCapture } from '../src/lib/jobCapture.ts';
import { matchJob } from '../src/lib/jobMatch.ts';

const TODAY = '2026-12-30';
const app = (over = {}) => ({ status: 'Süreçte' as const, date: '2026-12-23', followUpDate: '', interviewDate: '', ...over });

test('days roll over months and years', () => {
  assert.equal(addDays('2026-12-30', 7), '2027-01-06');
  assert.equal(addDays('2028-02-28', 1), '2028-02-29');
  assert.equal(localDay(new Date(2026, 0, 5, 0, 30)), '2026-01-05');
});

test('a follow-up is due a week after applying unless a day was chosen', () => {
  assert.equal(followUpOn(app(), TODAY), '2026-12-30');
  assert.equal(isFollowUpDue(app(), TODAY), true);
  assert.equal(isFollowUpDue(app({ followUpDate: '2027-01-04' }), TODAY), false);
  assert.equal(followUpOn(app({ status: 'Reddedildi', followUpDate: '2026-12-01' }), TODAY), '');
});

test('three silent weeks suggest no reply, and waiting another week clears it', () => {
  const old = app({ date: '2026-12-09' });
  assert.equal(looksUnanswered(old, TODAY), true);
  assert.equal(isFollowUpDue(old, TODAY), false);
  assert.equal(looksUnanswered(app({ date: '2026-12-10' }), TODAY), false);
  assert.equal(looksUnanswered({ ...old, followUpDate: addDays(TODAY, 7) }, TODAY), false);
  assert.equal(isFollowUpDue({ ...old, followUpDate: TODAY }, TODAY), true);
  assert.equal(looksUnanswered({ ...old, followUpDate: '2026-12-29' }, TODAY), true);
  assert.equal(looksUnanswered({ ...old, interviewDate: '2027-01-02' }, TODAY), false);
  assert.equal(looksUnanswered({ ...old, status: 'Teknik Mülakat' as never }, TODAY), false);
});

test('a past interview does not hide the coming follow-up', () => {
  assert.equal(nextDate(app({ interviewDate: '2026-12-20', followUpDate: '2027-01-02' }), TODAY), '2027-01-02');
});

test('an interview becomes a calendar event', () => {
  const base = { id: 'x', companyName: 'Şirket, A;Ş', position: 'Çok uzun bir pozisyon adı ve biraz daha uzun bir açıklama', interviewDate: '2026-12-31' };
  const allDay = interviewIcs(base, 'tr');
  assert.match(allDay, /DTSTART;VALUE=DATE:20261231\r\nDTEND;VALUE=DATE:20270101/);
  assert.match(allDay, /Şirket\\, A\\;Ş/);
  for (const line of allDay.split('\r\n')) assert.ok(Buffer.byteLength(line) <= 75, line);
  const timed = interviewIcs({ ...base, interviewTime: '14:30' }, 'tr');
  const start = new Date('2026-12-31T14:30').toISOString().slice(0, 19).replace(/[-:]/g, '');
  assert.ok(timed.includes(`DTSTART:${start}Z`));
  assert.equal(new URL(googleCalendarUrl(base, 'en')).searchParams.get('dates'), '20261231/20270101');
});

test('a captured posting keeps only fields it is allowed to set', () => {
  const link = (job: unknown) => `#ilan=${encodeURIComponent(JSON.stringify(job))}`;
  assert.deepEqual(parseCapture(link({ companyName: ' A ', platform: 'LinkedIn', jobLink: 'javascript:alert(1)', status: 'Olumlu', userId: 'x' })), { companyName: 'A', platform: 'LinkedIn' });
  assert.equal(parseCapture(link({ companyName: 'a'.repeat(500) }))?.companyName?.length, 120);
  assert.equal(parseCapture(link({ platform: 'Bilinmeyen' })), null);
  for (const bad of ['', '#ilan=%', '#ilan=null', '#top']) assert.equal(parseCapture(bad), null);
});

test('matches a posting to a CV across languages and Turkish endings', () => {
  const posting = 'React ve TypeScript bilen, Docker’da deneyimli geliştirici. İngilizce şart. Raporlama yapacak. Ödeme altyapısı ve ödeme sistemleri.';
  const match = matchJob('React, TypeScript, English. Ödemelerde çalıştım.', posting);
  assert.deepEqual(match?.matched.slice(0, 3), ['JavaScript', 'TypeScript', 'React'].filter(s => s !== 'JavaScript').concat('İngilizce'));
  assert.ok(match?.missing.includes('Docker') && match.missing.includes('Raporlama'));
  assert.ok(match!.score > 40 && match!.score < 80);
  assert.equal(matchJob('Java', 'JavaScript, HTML, CSS')?.matched.length, 0);
  assert.equal(matchJob('x', 'kısa metin'), null);
});
