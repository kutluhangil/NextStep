import assert from 'node:assert/strict';
import { test } from 'node:test';
import { computeATSScore, joinTextItems, parseCVSections } from '../src/lib/cvAnalysis.ts';

const TURKISH = 'Örnek Kişi\nornek@eposta.com +90 555 000 00 00\nÖZET\nReact ile proje geliştirdi.\nDENEYİM\nEkibi yönetti.\nEĞİTİM\nMühendislik\nBECERİLER\nSQL';

test('splits a CV at Turkish and English headings', () => {
  assert.deepEqual(Object.keys(parseCVSections(TURKISH)), ['Genel', 'ÖZET', 'DENEYİM', 'EĞİTİM', 'BECERİLER']);
  assert.deepEqual(Object.keys(parseCVSections('Education\nX\nWork Experience:\nY')), ['Education', 'Work Experience:']);
});

test('a sentence that mentions a heading is not a heading', () => {
  assert.deepEqual(Object.keys(parseCVSections('5 yıl deneyim sahibi')), ['Genel']);
});

test('a CV in one language can earn every section point', () => {
  assert.equal(computeATSScore(TURKISH).breakdown['Bölümler'], 25);
  assert.equal(computeATSScore('').score, 0);
});

test('keeps the line breaks of the PDF', () => {
  assert.equal(joinTextItems([{ str: 'ÖZET', hasEOL: true }, { str: 'a' }, { str: ' b' }]), 'ÖZET\na b');
});
