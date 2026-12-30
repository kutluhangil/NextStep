import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Trash2, CheckCircle2, AlertTriangle, ShieldCheck, FileText } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { useLanguage } from '../lib/i18n';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAppStore } from '../store/useAppStore';

pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
    'pdfjs-dist/build/pdf.worker.min.mjs',
    import.meta.url
).toString();

const ATS_KEYWORDS = [
    'experience', 'education', 'skills', 'summary', 'project', 'achievement',
    'responsible', 'developed', 'managed', 'led', 'created', 'built', 'designed',
    'implemented', 'javascript', 'typescript', 'react', 'python', 'sql',
    'deneyim', 'eğitim', 'beceri', 'özet', 'proje', 'başarı', 'geliştirdi',
    'yönetti', 'tasarladı', 'oluşturdu',
];

const ATS_MUST_SECTIONS = ['experience', 'education', 'skills', 'contact', 'deneyim', 'eğitim', 'beceri', 'iletişim'];

function computeATSScore(text: string): { score: number; breakdown: Record<string, number>; tips: string[] } {
    const lower = text.toLowerCase();
    const words = lower.split(/\s+/).filter(Boolean);
    const tips: string[] = [];

    const keywordScore = Math.min(30, ATS_KEYWORDS.filter(k => lower.includes(k)).length * 2);
    const sectionScore = Math.min(25, ATS_MUST_SECTIONS.filter(s => lower.includes(s)).length * 5);
    const lengthScore = words.length > 300 ? 20 : Math.round((words.length / 300) * 20);
    const emailScore = /\b[\w.-]+@[\w.-]+\.\w{2,}\b/.test(lower) ? 10 : 0;
    const phoneScore = /(\+?\d[\d\s\-().]{7,}\d)/.test(lower) ? 10 : 0;
    const linkScore = /(github|linkedin|portfolio|behance)/.test(lower) ? 5 : 0;

    if (!emailScore) tips.push('E-posta adresi eklemeyi unutmayın.');
    if (!phoneScore) tips.push('Telefon numarası eksik.');
    if (linkScore === 0) tips.push('GitHub veya LinkedIn profil linki ekleyin.');
    if (lengthScore < 15) tips.push('CV içeriği çok kısa — daha fazla deneyim ve beceri ekleyin.');
    if (sectionScore < 15) tips.push('Experience, Education, Skills bölümleri net başlıklarla ayrılmalı.');
    if (keywordScore < 15) tips.push('Sektörünüze özgü eylem fiilleri ve anahtar kelimeler kullanın.');

    const total = keywordScore + sectionScore + lengthScore + emailScore + phoneScore + linkScore;
    return {
        score: Math.min(100, total),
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

function parseCVSections(text: string): Record<string, string> {
    const sectionHeaders = [
        'EXPERIENCE', 'EDUCATION', 'SKILLS', 'SUMMARY', 'CONTACT', 'PROJECTS', 'CERTIFICATIONS',
        'DENEYİM', 'EĞİTİM', 'BECERİLER', 'ÖZET', 'İLETİŞİM', 'PROJELER',
    ];
    const sections: Record<string, string> = {};
    let currentSection = 'Genel';
    const lines = text.split('\n');

    for (const line of lines) {
        const trimmed = line.trim().toUpperCase();
        const isHeader = sectionHeaders.some(h => trimmed.includes(h) && trimmed.length < 40);
        if (isHeader) {
            currentSection = line.trim();
            sections[currentSection] = '';
        } else {
            sections[currentSection] = (sections[currentSection] || '') + '\n' + line;
        }
    }
    return sections;
}

const MAX_BREAKDOWN: Record<string, number> = {
    'Anahtar Kelimeler': 30,
    'Bölümler': 25,
    'İçerik Uzunluğu': 20,
    'İletişim Bilgisi': 20,
    'Profil Linkleri': 5,
};

const BREAKDOWN_EN: Record<string, string> = {
    'Anahtar Kelimeler': 'Keywords',
    'Bölümler': 'Sections',
    'İçerik Uzunluğu': 'Length',
    'İletişim Bilgisi': 'Contact details',
    'Profil Linkleri': 'Profile links',
};

const ScoreRing = ({ score }: { score: number }) => {
    const r = 52;
    const c = 2 * Math.PI * r;
    const color = score >= 75 ? 'var(--ns-ink)' : score >= 50 ? '#ff6400' : '#ef4444';
    return (
        <div className="relative flex items-center justify-center w-36 h-36">
            <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90">
                <circle cx="60" cy="60" r={r} strokeWidth="10" stroke={'var(--ns-surface-2)'} fill="none" />
                <circle
                    cx="60"
                    cy="60"
                    r={r}
                    strokeWidth="10"
                    stroke={color}
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={c}
                    strokeDashoffset={c - (score / 100) * c}
                    style={{ transition: 'stroke-dashoffset 1s cubic-bezier(0.22, 1, 0.36, 1)' }}
                />
            </svg>
            <div className="absolute text-center">
                <div className="text-3xl font-medium leading-none" style={{ color }}>
                    {score}
                </div>
                <div className={`text-[13px] font-medium mt-1 text-ns-muted`}>/ 100</div>
            </div>
        </div>
    );
};

const CVPage = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'CV & ATS Analizi' : 'CV & ATS Audit');

    const cvAnalysis = useAppStore(s => s.cvAnalysis);
    const saveCVAnalysisAsync = useAppStore(s => s.saveCVAnalysisAsync);
    const deleteCVAnalysisAsync = useAppStore(s => s.deleteCVAnalysisAsync);
    const setCVAnalysis = useAppStore(s => s.setCVAnalysis);
    const firebaseUid = useAppStore(s => s.firebaseUid);

    const [loading, setLoading] = useState(false);
    const [dragOver, setDragOver] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [activeSection, setActiveSection] = useState<string>('');
    const fileRef = useRef<HTMLInputElement>(null);

    const fileName = cvAnalysis?.fileName ?? '';
    const sections = cvAnalysis?.sections ?? {};
    const sectionKeys = Object.keys(sections).filter(k => sections[k]?.trim());
    const currentSectionKey = sectionKeys.includes(activeSection) ? activeSection : sectionKeys[0] ?? '';

    const processPDF = async (file: File) => {
        if (!file.name.toLowerCase().endsWith('.pdf')) {
            setErrorMsg(lang === 'tr' ? 'Lütfen yalnızca PDF dosyası yükleyin.' : 'Please upload a PDF file.');
            return;
        }
        setLoading(true);
        setErrorMsg('');
        try {
            const arrayBuffer = await file.arrayBuffer();
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let fullText = '';
            for (let p = 1; p <= pdf.numPages; p++) {
                const page = await pdf.getPage(p);
                const content = await page.getTextContent();
                fullText += content.items.map((i: unknown) => (i as { str?: string }).str ?? '').join(' ') + '\n';
            }
            const parsedSections = parseCVSections(fullText);
            const ats = computeATSScore(fullText);
            const cv = {
                fileName: file.name,
                sections: parsedSections,
                atsScore: ats.score,
                atsBreakdown: ats.breakdown,
                atsTips: ats.tips,
                uploadedAt: Date.now(),
            };
            if (firebaseUid) await saveCVAnalysisAsync(cv);
            else setCVAnalysis(cv);
        } catch {
            setErrorMsg(
                lang === 'tr'
                    ? 'PDF okunamadı. Metin tabanlı bir PDF deneyin.'
                    : 'Could not read PDF. Please try a text-based PDF.'
            );
        } finally {
            setLoading(false);
        }
    };

    const card = 'bg-ns-surface border-transparent text-ns-ink';
    const muted = 'text-ns-muted';

    return (
        <div className="mx-auto max-w-[1440px] lg:px-8 px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* Header */}
            <div className="pb-2">
                <div>
                    <span className="inline-flex items-center gap-1.5 text-[14px] text-ns-muted">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {lang === 'tr' ? 'PDF tarayıcında okunur' : 'Your PDF is read in the browser'}
                    </span>
                    <h1 className="mt-4 ns-page-title">
                        {lang === 'tr' ? 'CV & ATS Puanlayıcı' : 'CV & ATS Audit'}
                    </h1>
                    <p className="mt-3 text-[17px] leading-7 text-ns-muted max-w-lg">
                        {lang === 'tr'
                            ? 'PDF dosyan tarayıcıda anında ayrıştırılır; 5 eksenli ATS puanını ve eksik noktaları saniyeler içinde gör.'
                            : 'Your PDF is parsed locally in your browser for an instant 5-axis ATS score and actionable fixes.'}
                    </p>
                </div>
            </div>

            {/* Dropzone */}
            <div
                onDragOver={e => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onDrop={e => {
                    e.preventDefault();
                    setDragOver(false);
                    const file = e.dataTransfer.files?.[0];
                    if (file) void processPDF(file);
                }}
                onClick={() => fileRef.current?.click()}
                className={`rounded-2xl border-2 border-dashed p-8 sm:p-10 text-center cursor-pointer transition-all ${
                    dragOver
                        ? 'border-ns-ink bg-ns-surface-2'
                        : 'border-ns-border bg-ns-bg hover:border-ns-ink'
                }`}
            >
                <input
                    ref={fileRef}
                    type="file"
                    accept="application/pdf,.pdf"
                    className="hidden"
                    onChange={e => {
                        const file = e.target.files?.[0];
                        if (file) void processPDF(file);
                        e.target.value = '';
                    }}
                />
                <div className="w-12 h-12 rounded-2xl bg-ns-surface-2 text-ns-ink flex items-center justify-center mx-auto mb-3">
                    <Upload className="w-5 h-5" />
                </div>
                <div className="font-medium text-[20px] tracking-[-0.015em]">
                    {loading
                        ? lang === 'tr'
                            ? 'PDF okunuyor...'
                            : 'Reading your PDF...'
                        : fileName
                          ? `${fileName} (${lang === 'tr' ? 'değiştirmek için tıkla' : 'click to replace'})`
                          : lang === 'tr'
                            ? 'PDF CV dosyanı buraya sürükle veya tıkla'
                            : 'Drag & drop your PDF resume here, or click to browse'}
                </div>
                <p className={`mt-1 text-[13px] ${muted}`}>
                    {lang === 'tr'
                        ? 'PDF dosyası yüklenmez. Okunan metin, puan ve öneriler hesabına kaydedilir; istediğin an temizleyebilirsin.'
                        : 'The PDF itself is never uploaded. The extracted text, score and tips are saved to your account, and you can clear them anytime.'}
                </p>
            </div>

            {errorMsg && (
                <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 px-4 py-3 text-sm font-medium text-rose-600">
                    {errorMsg}
                </div>
            )}

            {/* Results */}
            <AnimatePresence>
                {cvAnalysis && (
                    <motion.div
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="space-y-5"
                    >
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                            {/* Score Card */}
                            <div className={`lg:col-span-5 rounded-2xl border p-6 flex flex-col items-center justify-between text-center ${card}`}>
                                <div className="w-full flex items-center justify-between mb-2">
                                    <span className={`text-[13px] font-medium  ${muted}`}>
                                        {lang === 'tr' ? 'ATS SKORU' : 'ATS SCORE'}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => void deleteCVAnalysisAsync()}
                                        className="inline-flex items-center gap-1 text-[13px] font-medium text-rose-500 hover:underline cursor-pointer"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        {lang === 'tr' ? 'Temizle' : 'Clear'}
                                    </button>
                                </div>
                                <ScoreRing score={cvAnalysis.atsScore} />
                                <div className="mt-3">
                                    <div className="font-medium text-lg">
                                        {cvAnalysis.atsScore >= 80
                                            ? lang === 'tr'
                                                ? 'Güçlü ATS Uyumu!'
                                                : 'Strong ATS Readiness!'
                                            : cvAnalysis.atsScore >= 55
                                              ? lang === 'tr'
                                                  ? 'İyi Başlangıç — Birkaç Dokunuş Gerekli'
                                                  : 'Good Start — Room to Polish'
                                              : lang === 'tr'
                                                ? 'Geliştirilmesi Gerekiyor'
                                                : 'Needs Improvement'}
                                    </div>
                                    <p className={`text-[13px] mt-1 truncate max-w-[260px] ${muted}`}>{fileName}</p>
                                </div>
                            </div>

                            {/* Breakdown Bars */}
                            <div className={`lg:col-span-7 rounded-2xl border p-6 ${card}`}>
                                <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-5">
                                    {lang === 'tr' ? '5 Eksenli Puan Kırılımı' : '5-Axis Score Breakdown'}
                                </h2>
                                <div className="space-y-4">
                                    {Object.entries(cvAnalysis.atsBreakdown).map(([k, v]) => {
                                        const max = MAX_BREAKDOWN[k] ?? 25;
                                        const pct = Math.min(100, Math.round((v / max) * 100));
                                        return (
                                            <div key={k}>
                                                <div className="flex justify-between text-[13px] font-medium mb-1.5">
                                                    <span>{lang === 'en' ? (BREAKDOWN_EN[k] ?? k) : k}</span>
                                                    <span className={muted}>
                                                        {v} / {max}
                                                    </span>
                                                </div>
                                                <div className={`h-2.5 rounded-full overflow-hidden bg-ns-surface`}>
                                                    <div
                                                        className="h-full rounded-full bg-ns-ink transition-all duration-500"
                                                        style={{ width: `${pct}%` }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Improvement Tips */}
                        <div className={`rounded-2xl border p-6 ${card}`}>
                            <h2 className="font-medium text-[20px] tracking-[-0.015em] mb-4">
                                {lang === 'tr' ? 'İyileştirme Önerileri' : 'Actionable Recommendations'}
                            </h2>
                            {cvAnalysis.atsTips.length === 0 ? (
                                <div className="flex items-center gap-2.5 text-sm font-medium text-ns-ink">
                                    <CheckCircle2 className="w-5 h-5" />
                                    {lang === 'tr'
                                        ? 'Tüm temel ATS kontrolleri başarıyla geçti!'
                                        : 'All core ATS checks passed!'}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {cvAnalysis.atsTips.map(tip => (
                                        <div
                                            key={tip}
                                            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm bg-ns-bg border-ns-border`}
                                        >
                                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-500" />
                                            <span>{tip}</span>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Parsed Sections */}
                        {sectionKeys.length > 0 && (
                            <div className={`rounded-2xl border p-6 ${card}`}>
                                <div className="flex items-center gap-2 mb-4">
                                    <FileText className="w-4 h-4 text-ns-ink" />
                                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">
                                        {lang === 'tr' ? 'Ayrıştırılan CV Bölümleri' : 'Parsed CV Sections'}
                                    </h2>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {sectionKeys.map(key => (
                                        <button
                                            type="button"
                                            key={key}
                                            onClick={() => setActiveSection(key)}
                                            className={`rounded-xl px-3.5 py-1.5 text-[13px] font-medium transition-colors cursor-pointer ${
                                                currentSectionKey === key
                                                    ? 'bg-ns-ink text-ns-bg'
                                                    : 'bg-ns-surface text-ns-ink hover:bg-ns-surface-2'
                                            }`}
                                        >
                                            {key}
                                        </button>
                                    ))}
                                </div>
                                <pre
                                    className={`rounded-2xl border p-4 text-xs sm:text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[300px] overflow-y-auto bg-ns-bg border-ns-border text-ns-ink`}
                                >
                                    {sections[currentSectionKey]?.trim()}
                                </pre>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default CVPage;
