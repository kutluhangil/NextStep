import { useState } from 'react';
import { MailQuestion } from 'lucide-react';
import { useAppStore, type Application } from '../../store/useAppStore';
import { FOLLOW_UP_DAYS, addDays } from '../../lib/followUp';
import { localDay } from '../../lib/dates';
import { useLanguage } from '../../lib/i18n';

/** Suggests closing applications that have been silent for three weeks. The user decides. */
export function UnansweredCard({ applications }: { applications: Application[] }) {
    const { lang, t } = useLanguage();
    const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
    const updateApplicationAsync = useAppStore(s => s.updateApplicationAsync);
    const [busy, setBusy] = useState(false);
    const [failed, setFailed] = useState(false);
    if (applications.length === 0) return null;

    const update = async (apps: Application[], change: Partial<Application>) => {
        setBusy(true);
        setFailed(false);
        try {
            for (const app of apps) await updateApplicationAsync(app.id, change);
        } catch {
            setFailed(true);
        } finally {
            setBusy(false);
        }
    };
    const button = 'rounded-xl border border-ns-border bg-ns-bg px-3.5 py-2 text-[13px] font-medium hover:border-ns-ink transition-colors disabled:opacity-50 cursor-pointer';

    return (
        <section className="rounded-2xl bg-ns-surface p-5 text-ns-ink" aria-labelledby="unanswered">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 id="unanswered" className="flex items-center gap-2 text-[20px] font-medium tracking-[-0.015em]">
                    <MailQuestion className="w-5 h-5" />
                    {c(`Üç haftadır ses yok (${applications.length})`, `Silent for three weeks (${applications.length})`)}
                </h2>
                {applications.length > 1 && (
                    <button type="button" disabled={busy} onClick={() => void update(applications, { status: 'Yanıt Yok' })} className={button}>
                        {c('Hepsini “Yanıt Yok” yap', 'Mark all “No reply”')}
                    </button>
                )}
            </div>
            <ul className="mt-3 divide-y divide-ns-border">
                {applications.slice(0, 5).map(app => (
                    <li key={app.id} className="flex flex-col gap-2.5 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="min-w-0">
                            <div className="truncate text-[14px] font-medium">{app.companyName}</div>
                            <div className="truncate text-[13px] text-ns-muted">{app.position} · {new Date(app.date).toLocaleDateString(t('locale'), { day: 'numeric', month: 'long' })}</div>
                        </div>
                        <div className="flex shrink-0 gap-2">
                            <button type="button" disabled={busy} onClick={() => void update([app], { followUpDate: addDays(localDay(), FOLLOW_UP_DAYS) })} className={button}>{c('Bir hafta daha bekle', 'Wait another week')}</button>
                            <button type="button" disabled={busy} onClick={() => void update([app], { status: 'Yanıt Yok' })} className={button}>{c('“Yanıt Yok” yap', 'Mark “No reply”')}</button>
                        </div>
                    </li>
                ))}
            </ul>
            {failed && <p role="alert" className="mt-2 text-[13px] text-rose-600">{c('Kaydedilemedi, yeniden dene.', 'Could not save, try again.')}</p>}
        </section>
    );
}
