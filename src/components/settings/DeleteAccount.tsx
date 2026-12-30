import { useState, type FormEvent } from 'react';
import { FirebaseError } from 'firebase/app';
import { useAppStore } from '../../store/useAppStore';
import { confirmIdentity, deleteAccount, hasPassword } from '../../lib/authService';
import { deleteReminders } from '../../lib/mailService';
import { useLanguage } from '../../lib/i18n';
import { safeStorage } from '../../lib/safeStorage';

const WRONG_PASSWORD = ['auth/wrong-password', 'auth/invalid-credential'];
const CLOSED_POPUP = ['auth/popup-closed-by-user', 'auth/cancelled-popup-request'];

export function DeleteAccount() {
    const { lang } = useLanguage();
    const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
    const wipeApplications = useAppStore(s => s.wipeApplications);
    const [open, setOpen] = useState(false);
    const [password, setPassword] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const withPassword = hasPassword();

    const close = () => {
        setOpen(false);
        setPassword('');
        setError('');
    };

    const submit = async (e: FormEvent) => {
        e.preventDefault();
        setBusy(true);
        setError('');
        try {
            // Identity comes first: Firebase refuses to delete an old session, and by then the data would be gone.
            await confirmIdentity(withPassword ? password : undefined);
            await deleteReminders();
            await wipeApplications();
            await deleteAccount();
            safeStorage.remove('nextstep-storage');
            safeStorage.remove('nextstep-remembered-email');
            window.location.href = '/';
        } catch (cause) {
            const code = cause instanceof FirebaseError ? cause.code : '';
            if (WRONG_PASSWORD.includes(code)) setError(c('Şifre yanlış.', 'Wrong password.'));
            else if (!CLOSED_POPUP.includes(code)) setError(c('Hesap silinemedi. Bağlantını kontrol edip yeniden dene.', 'Could not delete the account. Check your connection and try again.'));
            setBusy(false);
        }
    };

    return (
        <div className="mt-5 border-t border-rose-500/25 pt-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="font-medium text-rose-600">{c('Hesabımı sil', 'Delete my account')}</div>
                    <p className="mt-1 text-[13px] text-ns-muted">{c('Hesabın, başvuruların, CV analizin ve hatırlatmaların kalıcı olarak silinir.', 'Your account, applications, CV analysis and reminders are permanently deleted.')}</p>
                </div>
                {!open && (
                    <button type="button" onClick={() => setOpen(true)} className="shrink-0 self-start sm:self-auto rounded-xl border border-rose-400/60 px-4 py-2 text-[13px] font-medium text-rose-600 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer">
                        {c('Hesabımı sil', 'Delete my account')}
                    </button>
                )}
            </div>
            {open && (
                <form onSubmit={submit} className="mt-4 space-y-3">
                    {withPassword ? (
                        <label className="block text-[13px] font-medium">
                            {c('Onaylamak için şifreni yaz', 'Type your password to confirm')}
                            <input
                                type="password"
                                autoComplete="current-password"
                                autoFocus
                                required
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                className="mt-1.5 block w-full max-w-[320px] rounded-xl border border-ns-border bg-ns-bg px-3.5 py-2.5 text-base text-ns-ink outline-none focus:border-ns-ink"
                            />
                        </label>
                    ) : (
                        <p className="text-[13px]">{c('Onaylamak için açılan pencerede Google hesabını yeniden seç.', 'To confirm, pick your Google account again in the window that opens.')}</p>
                    )}
                    {error && <p role="alert" className="text-[13px] font-medium text-rose-600">{error}</p>}
                    <div className="flex gap-2">
                        <button type="button" disabled={busy} onClick={close} className="ns-btn-outline px-3.5 py-2 text-[13px] cursor-pointer">{c('Vazgeç', 'Cancel')}</button>
                        <button type="submit" disabled={busy} className="rounded-xl bg-rose-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer">
                            {busy ? c('Siliniyor...', 'Deleting...') : c('Kalıcı olarak sil', 'Delete permanently')}
                        </button>
                    </div>
                </form>
            )}
        </div>
    );
}
