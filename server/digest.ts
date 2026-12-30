// Turns one person's open applications into the reminder mail of the day.
import { addDays, followUpOn, looksUnanswered } from '../src/lib/followUp.ts';

export interface MailItem {
  companyName: string;
  position: string;
  status: 'Süreçte' | 'Görüşme Bekleniyor' | 'Teknik Mülakat' | 'İK Mülakatı' | 'Vaka / Ödev' | 'Teklif Alındı';
  date: string;
  followUpDate: string;
  interviewDate: string;
}

export interface Subscriber {
  email: string;
  lang: 'tr' | 'en';
  items: MailItem[];
  /** Everything due up to this day has been mailed. */
  sentThrough: string;
  /** Opens the unsubscribe page without signing in. */
  key: string;
}

const SITE = 'https://nextstep.kutluhangil.dev';
const LISTED = 10;
const escapeHtml = (text: string) => text.replace(/[&<>"']/g, (char) => `&#${char.charCodeAt(0)};`);
const isMonday = (day: string) => new Date(`${day}T12:00:00Z`).getUTCDay() === 1;

export function digest({ items, lang, sentThrough, key }: Subscriber, today: string) {
  const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
  const shortDay = (day: string) => new Date(`${day}T12:00:00Z`).toLocaleDateString(lang === 'tr' ? 'tr-TR' : 'en-GB', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  const name = (item: MailItem) => `${item.companyName}, ${item.position}`;
  const tomorrow = addDays(today, 1);

  const interviews = items.filter((i) => i.interviewDate >= today && i.interviewDate <= tomorrow && i.interviewDate > addDays(sentThrough, 1));
  const due = items.filter((i) => {
    const day = followUpOn(i, today);
    return day > sentThrough && day <= today;
  });
  const sections = [
    { title: c('Mülakatın yaklaşıyor', 'Interview coming up'), rows: interviews.map((i) => `${name(i)}: ${i.interviewDate === today ? c('bugün', 'today') : c('yarın', 'tomorrow')}`) },
    { title: c('Takip zamanı geldi', 'Time to follow up'), rows: due.map(name) },
  ];
  let subject = interviews.length > 0
    ? c(`Mülakat hatırlatması: ${interviews[0].companyName}`, `Interview reminder: ${interviews[0].companyName}`)
    : c(`${due.length} başvurunun takip zamanı geldi`, `${due.length} ${due.length === 1 ? 'application needs' : 'applications need'} a follow-up`);

  if (isMonday(today) && items.length > 0) {
    const weekEnd = addDays(today, 6);
    const added = items.filter((i) => i.date >= addDays(today, -7)).length;
    const silent = items.filter((i) => looksUnanswered(i, today));
    const planned = items.filter((i) => i.interviewDate > tomorrow && i.interviewDate <= weekEnd);
    sections.push(
      { title: c('Haftanın özeti', 'Your week'), rows: [c(`${items.length} açık başvuru, son 7 günde ${added} yeni`, `${items.length} open applications, ${added} added in the last 7 days`)] },
      { title: c('Bu haftaki mülakatlar', 'Interviews this week'), rows: planned.map((i) => `${name(i)}: ${shortDay(i.interviewDate)}`) },
      { title: c('Üç haftadır yanıt yok', 'No reply for three weeks'), rows: silent.map(name) },
    );
    if (interviews.length === 0) subject = c('Haftalık başvuru özetin', 'Your weekly application summary');
  }

  const shown = sections.filter((s) => s.rows.length > 0).map(({ title, rows }) => ({
    title,
    rows: rows.length > LISTED ? [...rows.slice(0, LISTED), c(`ve ${rows.length - LISTED} tane daha`, `and ${rows.length - LISTED} more`)] : rows,
  }));
  if (shown.length === 0) return null;

  const stop = `${SITE}/api/unsubscribe?key=${key}`;
  const open = c('NextStep\'i aç', 'Open NextStep');
  const why = c('Bu maili NextStep ayarlarında hatırlatmaları açtığın için alıyorsun.', 'You get this mail because you turned on reminders in NextStep.');
  const off = c('Hatırlatmaları kapat', 'Turn off reminders');
  return {
    subject: subject.replace(/\s+/g, ' ').slice(0, 150),
    text: [...shown.map((s) => `${s.title}\n${s.rows.map((r) => `- ${r}`).join('\n')}`), `${open}: ${SITE}/dashboard`, `${why}\n${off}: ${stop}`].join('\n\n'),
    html: `<div style="max-width:520px;margin:0 auto;padding:24px;font:16px/1.5 -apple-system,Segoe UI,Arial,sans-serif;color:#0a0a0a">${
      shown.map((s) => `<h2 style="font-size:18px;font-weight:600;margin:24px 0 8px">${escapeHtml(s.title)}</h2><ul style="margin:0;padding-left:20px">${s.rows.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul>`).join('')
    }<p style="margin:28px 0"><a href="${SITE}/dashboard" style="background:#0a0a0a;color:#fff;padding:12px 22px;border-radius:24px;text-decoration:none">${escapeHtml(open)}</a></p><p style="font-size:13px;color:#666">${escapeHtml(why)} <a href="${stop}" style="color:#666">${escapeHtml(off)}</a></p></div>`,
    headers: { 'List-Unsubscribe': `<${stop}>`, 'List-Unsubscribe-Post': 'List-Unsubscribe=One-Click' },
  };
}
