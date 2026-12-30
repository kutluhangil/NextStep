import { useDeferredValue, useMemo, useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { matchJob } from '../../lib/jobMatch';
import { useLanguage } from '../../lib/i18n';

function Words({ title, words, strong }: { title: string; words: string[]; strong?: boolean }) {
    if (words.length === 0) return null;
    return (
        <div>
            <h3 className="mb-2 text-[13px] font-medium text-ns-muted">{title}</h3>
            <ul className="flex flex-wrap gap-1.5">
                {words.map(word => (
                    <li key={word} className={`rounded-full border px-3 py-1 text-[13px] font-medium ${strong ? 'border-ns-ink bg-ns-ink text-ns-bg' : 'border-ns-border bg-ns-bg text-ns-ink'}`}>{word}</li>
                ))}
            </ul>
        </div>
    );
}

/** Compares the CV on this page with a job posting. Runs in the browser. */
export function JobMatchCard({ cvText, initialText }: { cvText: string; initialText: string }) {
    const { lang } = useLanguage();
    const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
    const applications = useAppStore(s => s.applications);
    const saved = applications.filter(a => a.jobText);
    const [jobText, setJobText] = useState(initialText);
    const deferred = useDeferredValue(jobText);
    const match = useMemo(() => matchJob(cvText, deferred), [cvText, deferred]);
    const field = 'w-full rounded-xl border border-ns-border bg-ns-bg text-ns-ink p-3.5 text-base sm:text-sm outline-none focus:border-ns-ink';

    return (
        <section className="rounded-2xl p-6 space-y-4 bg-ns-surface text-ns-ink" aria-labelledby="job-match">
            <div>
                <h2 id="job-match" className="font-medium text-[20px] tracking-[-0.015em]">{c('İlanla karşılaştır', 'Compare with a job posting')}</h2>
                <p className="mt-1 text-[13px] text-ns-muted">{c('İlan metnini yapıştır; CV’nde geçmeyen kelimeleri gör. Karşılaştırma tarayıcında yapılır.', 'Paste the posting to see which words your CV is missing. The comparison runs in your browser.')}</p>
            </div>
            {saved.length > 0 && (
                <select
                    aria-label={c('Kayıtlı ilan seç', 'Pick a saved posting')}
                    value={saved.find(a => a.jobText === jobText)?.id ?? ''}
                    onChange={e => setJobText(saved.find(a => a.id === e.target.value)?.jobText ?? '')}
                    className={`${field} cursor-pointer`}
                >
                    <option value="">{c('Kayıtlı ilanlarından seç', 'Pick from your saved postings')}</option>
                    {saved.map(a => <option key={a.id} value={a.id}>{a.companyName}, {a.position}</option>)}
                </select>
            )}
            <textarea
                rows={6}
                value={jobText}
                onChange={e => setJobText(e.target.value)}
                aria-label={c('İlan metni', 'Job posting')}
                placeholder={c('İlan metnini buraya yapıştır...', 'Paste the job posting here...')}
                className={field}
            />
            <div aria-live="polite">
                {match ? (
                    <div className="space-y-4">
                        <p>
                            <span className="text-[40px] font-medium leading-none tracking-[-0.03em]">%{match.score}</span>{' '}
                            <span className="text-[14px] text-ns-muted">{c(`uyum: ${match.matched.length + match.missing.length} kelimeden ${match.matched.length} tanesi CV’nde var`, `match: ${match.matched.length} of ${match.matched.length + match.missing.length} words are in your CV`)}</span>
                        </p>
                        <Words strong title={c('CV’nde eksik', 'Missing from your CV')} words={match.missing} />
                        <Words title={c('CV’nde var', 'In your CV')} words={match.matched} />
                        <p className="text-[13px] text-ns-muted">{c('Yalnız gerçekten bildiğin şeyleri ekle. Puan kelimelere bakar, deneyimine değil.', 'Add only what you really know. The score looks at words, not at your experience.')}</p>
                    </div>
                ) : jobText.trim() && (
                    <p className="text-[14px] text-ns-muted">{c('Karşılaştırmak için metin çok kısa. İlanın tamamını yapıştır.', 'The text is too short to compare. Paste the whole posting.')}</p>
                )}
            </div>
        </section>
    );
}
