import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, Trash2, CheckCircle2, AlertTriangle, ShieldCheck, FileText } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import { useLanguage } from '../lib/i18n';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useAppStore } from '../store/useAppStore';
import { useDark } from '../hooks/useDark';
import { BotMascot } from '../components/mascots';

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

const ScoreRing = ({ score, isDark }: { score: number; isDark: boolean }) => {
    const r = 52;
    const c = 2 * Math.PI * r;
    const color = score >= 75 ? '#009f93' : score >= 50 ? '#f4b400' : '#ef4444';
    return (
        <div className="relative flex items-center justify-center w-36 h-36">
            <svg viewBox="0 0 120 120" className="w-36 h-36 -rotate-90">
                <circle cx="60" cy="60" r={r} strokeWidth="10" stroke={isDark ? 'rgba(255,255,255,0.08)' : '#f4f4f5'} fill="none" />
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
                <div className="font-display text-3xl font-bold leading-none" style={{ color }}>
                    {score}
                </div>
                <div className={`text-xs font-semibold mt-1 ${isDark ? 'text-zinc-400' : 'text-zinc-500'}`}>/ 100</div>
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
    const isDark = useDark();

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

    const card = isDark ? 'bg-[#18181b] border-transparent text-white' : 'bg-[#f4f4f5] border-transparent text-[#09090b]';
    const muted = isDark ? 'text-zinc-400' : 'text-zinc-500';

    const botMood = loading
        ? 'scan'
        : cvAnalysis
          ? cvAnalysis.atsScore >= 75
              ? 'celebrate'
              : 'wave'
          : 'idle';

    return (
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 pt-7 pb-10 space-y-6">
            {/* Header Banner with Bot Mascot */}
            <div className="rounded-[32px] bg-[#ffbf00] text-[#09090b] p-7 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#09090b] text-[#00ddb3] px-3 py-1 text-[13px] font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {lang === 'tr' ? 'PDF tarayıcında okunur' : 'Your PDF is read in the browser'}
                    </span>
                    <h1 className="mt-4 ns-page-title">
                        {lang === 'tr' ? 'CV & ATS Puanlayıcı' : 'CV & ATS Audit'}
                    </h1>
                    <p className="mt-3 text-[17px] leading-7 text-[#09090b]/80 max-w-lg">
                        {lang === 'tr'
                            ? 'PDF dosyan tarayıcıda anında ayrıştırılır; 5 eksenli ATS puanını ve eksik noktaları saniyeler içinde gör.'
                            : 'Your PDF is parsed locally in your browser for an instant 5-axis ATS score and actionable fixes.'}
                    </p>
                </div>
                <div className="shrink-0">
                    <BotMascot size={168} mood={botMood} />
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
                className={`rounded-[24px] border-2 border-dashed p-8 sm:p-10 text-center cursor-pointer transition-all ${
                    dragOver
                        ? 'border-[#009f93] bg-[#009f93]/8'
                        : isDark
                          ? 'border-[#27272a] bg-[#141416] hover:border-[#00c9a7]/50'
                          : 'border-[#d4d4d8] bg-white hover:border-[#009f93]'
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
                <div className="w-12 h-12 rounded-2xl bg-[#009f93]/12 text-[#009f93] flex items-center justify-center mx-auto mb-3">
                    <Upload className="w-5 h-5" />
                </div>
                <div className="font-display font-medium text-[21px] tracking-[-0.01em]">
                    {loading
                        ? lang === 'tr'
                            ? 'Bot PDF metnini tarıyor...'
                            : 'Bot is scanning your PDF...'
                        : fileName
                          ? `${fileName} (${lang === 'tr' ? 'değiştirmek için tıkla' : 'click to replace'})`
                          : lang === 'tr'
                            ? 'PDF CV dosyanı buraya sürükle veya tıkla'
                            : 'Drag & drop your PDF resume here, or click to browse'}
                </div>
                <p className={`mt-1 text-xs ${muted}`}>
                    {lang === 'tr'
                        ? 'PDF dosyası yüklenmez. Okunan metin, puan ve öneriler hesabına kaydedilir; istediğin an temizleyebilirsin.'
                        : 'The PDF itself is never uploaded. The extracted text, score and tips are saved to your account, and you can clear them anytime.'}
                </p>
            </div>

            {errorMsg && (
                <div className="rounded-xl border border-rose-300 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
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
                            <div className={`lg:col-span-5 rounded-[24px] border p-6 flex flex-col items-center justify-between text-center ${card}`}>
                                <div className="w-full flex items-center justify-between mb-2">
                                    <span className={`text-xs font-bold uppercase tracking-wider ${muted}`}>
                                        {lang === 'tr' ? 'ATS SKORU' : 'ATS SCORE'}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => void deleteCVAnalysisAsync()}
                                        className="inline-flex items-center gap-1 text-xs font-semibold text-rose-500 hover:underline cursor-pointer"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        {lang === 'tr' ? 'Temizle' : 'Clear'}
                                    </button>
                                </div>
                                <ScoreRing score={cvAnalysis.atsScore} isDark={isDark} />
                                <div className="mt-3">
                                    <div className="font-display font-medium text-lg">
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
                                    <p className={`text-xs mt-1 truncate max-w-[260px] ${muted}`}>{fileName}</p>
                                </div>
                            </div>

                            {/* Breakdown Bars */}
                            <div className={`lg:col-span-7 rounded-[24px] border p-6 ${card}`}>
                                <h2 className="font-display font-medium text-[21px] tracking-[-0.01em] mb-5">
                                    {lang === 'tr' ? '5 Eksenli Puan Kırılımı' : '5-Axis Score Breakdown'}
                                </h2>
                                <div className="space-y-4">
                                    {Object.entries(cvAnalysis.atsBreakdown).map(([k, v]) => {
                                        const max = MAX_BREAKDOWN[k] ?? 25;
                                        const pct = Math.min(100, Math.round((v / max) * 100));
                                        return (
                                            <div key={k}>
                                                <div className="flex justify-between text-xs font-semibold mb-1.5">
                                                    <span>{lang === 'en' ? (BREAKDOWN_EN[k] ?? k) : k}</span>
                                                    <span className={muted}>
                                                        {v} / {max}
                                                    </span>
                                                </div>
                                                <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-white/8' : 'bg-[#f4f4f5]'}`}>
                                                    <div
                                                        className="h-full rounded-full bg-[#009f93] transition-all duration-500"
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
                        <div className={`rounded-[24px] border p-6 ${card}`}>
                            <h2 className="font-display font-medium text-[21px] tracking-[-0.01em] mb-4">
                                {lang === 'tr' ? 'İyileştirme Önerileri' : 'Actionable Recommendations'}
                            </h2>
                            {cvAnalysis.atsTips.length === 0 ? (
                                <div className="flex items-center gap-2.5 text-sm font-semibold text-[#009f93]">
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
                                            className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-sm ${
                                                isDark
                                                    ? 'bg-amber-500/8 border-amber-500/20 text-amber-200'
                                                    : 'bg-[#FFFBEB] border-amber-200 text-amber-900'
                                            }`}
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
                            <div className={`rounded-[24px] border p-6 ${card}`}>
                                <div className="flex items-center gap-2 mb-4">
                                    <FileText className="w-4 h-4 text-[#009f93]" />
                                    <h2 className="font-display font-medium text-[21px] tracking-[-0.01em]">
                                        {lang === 'tr' ? 'Ayrıştırılan CV Bölümleri' : 'Parsed CV Sections'}
                                    </h2>
                                </div>
                                <div className="flex flex-wrap gap-2 mb-4">
                                    {sectionKeys.map(key => (
                                        <button
                                            type="button"
                                            key={key}
                                            onClick={() => setActiveSection(key)}
                                            className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                                                currentSectionKey === key
                                                    ? 'bg-[#009f93] text-white'
                                                    : isDark
                                                      ? 'bg-white/6 text-zinc-300 hover:bg-white/10'
                                                      : 'bg-[#f4f4f5] text-zinc-700 hover:bg-[#e4e4e7]'
                                            }`}
                                        >
                                            {key}
                                        </button>
                                    ))}
                                </div>
                                <pre
                                    className={`rounded-2xl border p-4 text-xs sm:text-sm whitespace-pre-wrap font-sans leading-relaxed max-h-[300px] overflow-y-auto ${
                                        isDark ? 'bg-[#0d0d10] border-[#27272a] text-zinc-200' : 'bg-white border-[#e4e4e7] text-zinc-800'
                                    }`}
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
