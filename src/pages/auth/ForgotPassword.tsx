import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { CheckCircle2, Loader2 } from 'lucide-react';
import { resetPassword } from '../../lib/authService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { AuthShell } from '../../components/auth/AuthShell';
import { useLanguage } from '../../lib/i18n';

const ForgotPassword = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Şifremi Unuttum' : 'Reset Password');

    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [isSent, setIsSent] = useState(false);
    const [error, setError] = useState('');

    const handleSendLink = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;
        const trimmed = email.trim();
        if (!trimmed) {
            setError(lang === 'tr' ? 'Lütfen e-posta adresinizi girin.' : 'Please enter your email address.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            await resetPassword(trimmed, lang);
            setIsSent(true);
        } catch (err: unknown) {
            const errObj = err as { code?: string };
            if (errObj.code === 'auth/user-not-found' || errObj.code === 'auth/invalid-email') {
                setError(
                    lang === 'tr'
                        ? 'Bu e-posta adresiyle kayıtlı bir hesap bulunamadı.'
                        : 'No account found with this email address.'
                );
            } else if (errObj.code === 'auth/network-request-failed') {
                setError(lang === 'tr' ? 'Ağ bağlantısı yok.' : 'No internet connection.');
            } else if (errObj.code === 'auth/too-many-requests') {
                setError(lang === 'tr' ? 'Çok fazla deneme. Lütfen bekleyin.' : 'Too many attempts. Please wait.');
            } else {
                setError(lang === 'tr' ? 'Bir hata oluştu. Lütfen tekrar deneyin.' : 'Something went wrong. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            title={lang === 'tr' ? 'Şifreni sıfırla' : 'Reset password'}
            subtitle={
                lang === 'tr'
                    ? 'Hesabına ait e-posta adresini yaz, sıfırlama bağlantısı gönderelim.'
                    : "Enter your account email and we'll send you a reset link."
            }
        >
            <AnimatePresence mode="wait">
                {!isSent ? (
                    <motion.form
                        key="form"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onSubmit={handleSendLink}
                        className="flex flex-col gap-4"
                    >
                        {error && (
                            <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 px-4 py-3 text-[13px] font-medium text-rose-600">
                                {error}
                            </div>
                        )}
                        <div>
                            <label className="mb-1.5 block text-[12px] font-medium text-ns-muted">
                                {lang === 'tr' ? 'E-posta' : 'Email'}
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                autoComplete="email"
                                inputMode="email"
                                className="w-full rounded-xl border border-ns-border bg-ns-surface px-4 py-3 text-base sm:text-sm font-medium text-ns-ink outline-none transition-all placeholder:text-ns-muted focus:border-ns-ink focus:bg-ns-bg focus:ring-2 focus:ring-ns-ink"
                                placeholder="ornek@email.com"
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            disabled={loading || !email}
                            className="mt-1 w-full ns-btn-primary py-3.5 text-[14.5px] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                        >
                            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                            {loading
                                ? lang === 'tr'
                                    ? 'Gönderiliyor...'
                                    : 'Sending...'
                                : lang === 'tr'
                                  ? 'Sıfırlama Bağlantısı Gönder'
                                  : 'Send Reset Link'}
                        </button>
                        <div className="mt-3 text-center">
                            <Link to="/login" className="text-[13.5px] font-medium text-ns-ink hover:opacity-60">
                                ← {lang === 'tr' ? 'Giriş sayfasına dön' : 'Back to sign in'}
                            </Link>
                        </div>
                    </motion.form>
                ) : (
                    <motion.div
                        key="success"
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-2xl border border-ns-border bg-ns-surface p-6 text-center"
                    >
                        <div className="w-12 h-12 rounded-2xl bg-ns-ink text-ns-bg flex items-center justify-center mx-auto mb-4">
                            <CheckCircle2 className="w-6 h-6" />
                        </div>
                        <h3 className="font-medium text-[20px] text-ns-ink">
                            {lang === 'tr' ? 'Bağlantı gönderildi' : 'Reset link sent'}
                        </h3>
                        <p className="mt-2 text-[14px] text-ns-muted leading-relaxed">
                            <strong className="text-ns-ink">{email}</strong>{' '}
                            {lang === 'tr'
                                ? 'adresine şifre sıfırlama bağlantısı gönderildi. Gelen kutunda yoksa gereksiz klasörüne bak.'
                                : 'has been sent a password reset link. Check your junk folder if it is not in your inbox.'}
                        </p>
                        <Link
                            to="/login"
                            className="mt-6 inline-flex w-full items-center justify-center ns-btn-primary py-3 text-[14px]"
                        >
                            {lang === 'tr' ? 'Giriş Sayfasına Dön' : 'Back to Sign In'}
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>
        </AuthShell>
    );
};

export default ForgotPassword;
