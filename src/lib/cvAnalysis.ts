/** Lower-cases and drops accents, so DENEYİM, Deneyim and deneyim compare equal, and EDUCATION stays English. */
export function fold(text: string) {
    return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');
}

const KEYWORDS = [
    'experience', 'education', 'skills', 'summary', 'project', 'achievement',
    'responsible', 'developed', 'managed', 'led', 'created', 'built', 'designed',
    'implemented', 'javascript', 'typescript', 'react', 'python', 'sql',
    'deneyim', 'eğitim', 'beceri', 'özet', 'proje', 'başarı', 'geliştir',
    'yönet', 'tasarla', 'oluştur',
].map(fold);

const HEADERS = {
    experience: ['experience', 'work experience', 'professional experience', 'employment', 'deneyim', 'deneyimler', 'iş deneyimi', 'iş deneyimleri', 'tecrübe'],
    education: ['education', 'eğitim', 'eğitim bilgileri'],
    skills: ['skills', 'technical skills', 'beceriler', 'yetenekler', 'yetkinlikler', 'teknik beceriler'],
    contact: ['contact', 'contact information', 'iletişim', 'iletişim bilgileri'],
    summary: ['summary', 'professional summary', 'profile', 'about', 'about me', 'özet', 'profil', 'hakkımda', 'kariyer özeti'],
    other: ['projects', 'projeler', 'certifications', 'certificates', 'sertifikalar', 'languages', 'diller', 'yabancı dil', 'references', 'referanslar'],
};
const SCORED = ['experience', 'education', 'skills', 'contact', 'summary'] as const;
const KIND_BY_HEADER = new Map(Object.entries(HEADERS).flatMap(([kind, names]) => names.map(name => [fold(name), kind] as const)));

function headerKind(line: string) {
    return KIND_BY_HEADER.get(fold(line).replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim());
}

export function parseCVSections(text: string): Record<string, string> {
    const sections: Record<string, string> = {};
    let current = 'Genel';
    for (const line of text.split('\n')) {
        if (headerKind(line)) {
            current = line.trim();
            sections[current] ??= '';
        } else {
            sections[current] = `${sections[current] ?? ''}\n${line}`;
        }
    }
    return sections;
}

export function computeATSScore(text: string): { score: number; breakdown: Record<string, number>; tips: string[] } {
    const folded = fold(text);
    const words = folded.split(/\s+/).filter(Boolean);
    const kinds = new Set(text.split('\n').map(headerKind));
    const tips: string[] = [];

    const emailScore = /\b[\w.-]+@[\w.-]+\.\w{2,}\b/.test(folded) ? 10 : 0;
    const phoneScore = /(\+?\d[\d\s\-().]{7,}\d)/.test(folded) ? 10 : 0;
    // Contact details at the top of a CV usually have no heading of their own.
    if (emailScore && phoneScore) kinds.add('contact');

    const keywordScore = Math.min(30, KEYWORDS.filter(k => folded.includes(k)).length * 3);
    const sectionScore = SCORED.filter(kind => kinds.has(kind)).length * 5;
    const lengthScore = Math.min(20, Math.round((words.length / 300) * 20));
    const linkScore = /(github|linkedin|portfolio|behance)/.test(folded) ? 5 : 0;

    if (!emailScore) tips.push('E-posta adresi eklemeyi unutmayın.');
    if (!phoneScore) tips.push('Telefon numarası eksik.');
    if (!linkScore) tips.push('GitHub veya LinkedIn profil linki ekleyin.');
    if (lengthScore < 15) tips.push('CV içeriği çok kısa — daha fazla deneyim ve beceri ekleyin.');
    if (sectionScore < 20) tips.push('Deneyim, Eğitim ve Beceriler bölümleri net başlıklarla ayrılmalı.');
    if (keywordScore < 15) tips.push('Sektörünüze özgü eylem fiilleri ve anahtar kelimeler kullanın.');

    return {
        score: keywordScore + sectionScore + lengthScore + emailScore + phoneScore + linkScore,
        breakdown: {
            'Anahtar Kelimeler': keywordScore,
            'Bölümler': sectionScore,
            'İçerik Uzunluğu': lengthScore,
            'İletişim Bilgisi': emailScore + phoneScore,
            'Profil Linkleri': linkScore,
        },
        tips,
    };
}

/** Joins PDF text runs, keeping the line breaks that headings depend on. */
export function joinTextItems(items: readonly object[]) {
    return items.map(item => ('str' in item ? item.str : '') + ('hasEOL' in item && item.hasEOL ? '\n' : '')).join('');
}
