import { useState } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { confirmEmail } from '../../lib/authService';
import { deleteReminders, turnOnReminders } from '../../lib/mailService';
import { useLanguage } from '../../lib/i18n';

export function MailReminders({ notify }: { notify: (message: string) => void }) {
    const { lang } = useLanguage();
    const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
    const mail = useAppStore(s => s.mail);
    const setMail = useAppStore(s => s.setMail);
    const applications = useAppStore(s => s.applications);
    const user = useAppStore(s => s.user);
    const [busy, setBusy] = useState(false);

    if (!mail?.available) return null;

    const toggle = async () => {
        setBusy(true);
        try {
            if (mail.reminders) {
                await deleteReminders();
            } else if (await confirmEmail(lang)) {
                await turnOnReminders(applications, lang);
            } else {
                notify(c('Önce adresini doğrula: bağlantıyı e-postana gönderdik. Sonra yeniden aç.', 'Confirm your address first: we sent you a link. Then turn this on again.'));
                return;
            }
            setMail({ ...mail, reminders: !mail.reminders });
            notify(mail.reminders ? c('E-posta hatırlatmaları kapandı.', 'Email reminders are off.') : c('E-posta hatırlatmaları açıldı.', 'Email reminders are on.'));
        } catch {
            notify(c('Kaydedilemedi. Biraz sonra yeniden dene.', 'Could not save. Try again later.'));
        } finally {
            setBusy(false);
        }
    };

    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
                <div className="font-medium text-sm">{c('E-posta hatırlatmaları', 'Email reminders')}</div>
                <div className="text-[13px] text-ns-muted">
                    {c(
                        `Takip günü ve mülakattan bir gün önce, bir de pazartesi özeti. ${user?.email ?? ''} adresine gelir.`,
                        `On follow-up days, the day before an interview, and a summary on Mondays. Sent to ${user?.email ?? ''}.`,
                    )}
                </div>
            </div>
            <button
                type="button"
                role="switch"
                aria-checked={mail.reminders}
                aria-label={c('E-posta hatırlatmaları', 'Email reminders')}
                disabled={busy}
                onClick={() => void toggle()}
                className={`rounded-xl px-4 py-2 text-[13px] font-medium border shrink-0 self-start sm:self-auto cursor-pointer disabled:opacity-50 ${mail.reminders ? 'bg-ns-ink text-ns-bg border-ns-ink' : 'bg-ns-bg border-ns-border text-ns-ink'}`}
            >
                {mail.reminders ? c('Açık ✓', 'On ✓') : c('Kapalı', 'Off')}
            </button>
        </div>
    );
}
