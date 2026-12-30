import type { Application, ApplicationStatus, CVAnalysis, WorkType } from '../store/useAppStore';

const day = (offset: number) => new Date(Date.now() + offset * 864e5).toISOString().slice(0, 10);

type Row = [company: string, position: string, status: ApplicationStatus, platform: string, workType: WorkType, interviewIn: number, priority: Application['priority']];

// Invented companies.
const ROWS: Row[] = [
    ['Örnek Yazılım', 'Frontend Developer', 'Teknik Mülakat', 'LinkedIn', 'Uzaktan', 2, 'Yüksek'],
    ['Mavi Fintek', 'React Developer', 'Teklif Alındı', 'Kariyer.net', 'Hibrit', 0, 'Yüksek'],
    ['Kuzey Lojistik', 'Ürün Tasarımcısı', 'İK Mülakatı', 'LinkedIn', 'Ofis', 4, 'Orta'],
    ['Atlas Oyun', 'UI Engineer', 'Vaka / Ödev', 'Indeed', 'Uzaktan', 1, 'Orta'],
    ['Deniz Sağlık', 'Full-Stack Developer', 'Süreçte', 'Kariyer.net', 'Hibrit', 0, 'Düşük'],
    ['Poyraz Medya', 'Web Developer', 'Reddedildi', 'LinkedIn', 'Ofis', 0, 'Düşük'],
    ['Ada Eğitim', 'Frontend Developer', 'Yanıt Yok', 'Indeed', 'Uzaktan', 0, 'Orta'],
    ['Çınar Enerji', 'Yazılım Mühendisi', 'Görüşme Bekleniyor', 'LinkedIn', 'Hibrit', 6, 'Yüksek'],
];

export const sampleApplications = (): Application[] => ROWS.map(([companyName, position, status, platform, workType, interviewIn, priority], i) => ({
    id: `demo-${i}`,
    no: ROWS.length - i,
    companyName, position, status, platform, workType, priority,
    department: '',
    jobLink: '',
    date: day(-i * 6 - 3),
    city: 'İstanbul',
    country: 'Türkiye',
    contractType: 'Tam Zamanlı',
    salaryMin: '60000',
    salaryMax: '85000',
    salaryCurrency: 'TRY',
    salaryPeriod: 'Aylık',
    cvVersion: i % 2 ? 'v2' : 'v3',
    motivation: '',
    testLink: '',
    hrName: '',
    hrEmail: '',
    interviewDate: interviewIn ? day(interviewIn) : '',
    interviewNotes: '',
    followUpDate: i % 3 ? '' : day(1),
    offerAmount: '',
    rejectionReason: '',
    tags: 'react, frontend',
    notes: '',
    createdAt: Date.now() - i * 6 * 864e5,
}));

export const sampleCV = (): CVAnalysis => ({
    fileName: 'ornek-cv.pdf',
    sections: { Deneyim: 'Örnek Yazılım, Frontend Developer. React ve TypeScript ile başvuru panelini geliştirdi.' },
    atsScore: 82,
    atsBreakdown: { 'Anahtar Kelimeler': 24, 'Bölümler': 20, 'İçerik Uzunluğu': 13, 'İletişim Bilgisi': 20, 'Profil Linkleri': 5 },
    atsTips: ['CV içeriği çok kısa — daha fazla deneyim ve beceri ekleyin.'],
    uploadedAt: Date.now(),
});
