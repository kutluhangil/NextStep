import type { Application } from '../store/useAppStore';
import { statusLabel } from './applicationStatus';
import { localDay } from './dates';

type Lang = 'tr' | 'en';

const HEADINGS = {
    tr: ['Firma', 'Pozisyon', 'Durum', 'Tarih', 'Çalışma', 'Şehir', 'Platform', 'CV', 'Maaş', 'Takip', 'Etiketler'],
    en: ['Company', 'Position', 'Status', 'Date', 'Work', 'City', 'Platform', 'CV', 'Salary', 'Follow-up', 'Tags'],
};

function toRow(a: Application, lang: Lang) {
    const range = [a.salaryMin, a.salaryMax].filter(Boolean).join(' - ');
    return [
        a.companyName, a.position, statusLabel(a.status, lang), a.date, a.workType, a.city, a.platform, a.cvVersion,
        range && `${range} ${a.salaryCurrency ?? ''}`.trim(), a.followUpDate, a.tags,
    ].map(value => value ?? '');
}

const fileName = (extension: string) => `nextstep-basvurular-${localDay()}.${extension}`;

export async function exportExcel(applications: Application[], lang: Lang) {
    const XLSX = await import('xlsx');
    const sheet = XLSX.utils.aoa_to_sheet([HEADINGS[lang], ...applications.map(a => toRow(a, lang))]);
    sheet['!cols'] = [24, 28, 20, 12, 12, 14, 14, 10, 20, 12, 24].map(wch => ({ wch }));
    const book = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(book, sheet, 'NextStep');
    XLSX.writeFile(book, fileName('xlsx'));
}

async function loadFont(url: string) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Font ${response.status}`);
    const bytes = new Uint8Array(await response.arrayBuffer());
    let binary = '';
    for (let i = 0; i < bytes.length; i += 0x8000) binary += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
    return btoa(binary);
}

/** The fonts built into jsPDF have no ş, ğ, ı or İ, so the file carries its own. */
export async function exportPdf(applications: Application[], lang: Lang) {
    const [{ default: jsPDF }, { default: autoTable }, regularUrl, boldUrl] = await Promise.all([
        import('jspdf'),
        import('jspdf-autotable'),
        import('pdfjs-dist/standard_fonts/LiberationSans-Regular.ttf?url'),
        import('pdfjs-dist/standard_fonts/LiberationSans-Bold.ttf?url'),
    ]);
    const [regular, bold] = await Promise.all([loadFont(regularUrl.default), loadFont(boldUrl.default)]);
    const doc = new jsPDF({ orientation: 'landscape' });
    doc.addFileToVFS('regular.ttf', regular);
    doc.addFont('regular.ttf', 'Liberation', 'normal');
    doc.addFileToVFS('bold.ttf', bold);
    doc.addFont('bold.ttf', 'Liberation', 'bold');
    doc.setFont('Liberation', 'bold');
    doc.setFontSize(16);
    doc.text(lang === 'tr' ? 'NextStep: Başvurularım' : 'NextStep: My applications', 14, 16);
    autoTable(doc, {
        startY: 22,
        head: [HEADINGS[lang]],
        body: applications.map(a => toRow(a, lang).map(value => value || '-')),
        styles: { font: 'Liberation', fontSize: 8 },
        headStyles: { fillColor: [10, 10, 10], fontStyle: 'bold' },
    });
    doc.save(fileName('pdf'));
}
