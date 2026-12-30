import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2, AlertCircle } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { registerUser, loginWithGoogle } from '../../lib/authService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { AuthShell } from '../../components/auth/AuthShell';
import { afterSignIn } from '../../lib/jobCapture';
import { useLanguage } from '../../lib/i18n';

const LIMITS = {
    firstName: { max: 50 },
    lastName: { max: 50 },
    email: { max: 254 },
    password: { min: 6, max: 128 },
} as const;

const Register = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Kayıt Ol' : 'Create Account');

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const { state } = useLocation() as { state: { email?: string } | null };
    const [email, setEmail] = useState(state?.email ?? '');
    const [password, setPassword] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});

    const login = useAppStore(state => state.login);
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        if (loading) return;
        setLoading(true);
        setError('');
        try {
            const user = await loginWithGoogle();
            const name = user.displayName || user.email?.split('@')[0] || (lang === 'tr' ? 'Kullanıcı' : 'User');
            login(user.email ?? '', name, user.uid);
            navigate(afterSignIn(), { replace: true });
        } catch (err: unknown) {
            const e = err as { code?: string };
            if (e.code === 'auth/popup-blocked') {
                setError(
                    lang === 'tr'
                        ? 'Tarayıcı Google penceresini engelledi. Bu site için açılır pencerelere izin ver.'
                        : 'Your browser blocked the Google window. Allow pop-ups for this site.'
                );
            } else if (e.code !== 'auth/popup-closed-by-user' && e.code !== 'auth/cancelled-popup-request') {
                setError(
                    lang === 'tr'
                        ? 'Google ile kayıt yapılamadı. Tekrar deneyin.'
                        : 'Could not sign up with Google. Please try again.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;

        const trimmedEmail = email.trim();
        const trimmedFirst = firstName.trim();
        const trimmedLast = lastName.trim();
        const displayName = `${trimmedFirst} ${trimmedLast}`.trim();

        const errs: Record<string, string> = {};
        if (!trimmedFirst) {
            errs.firstName = lang === 'tr' ? 'Ad alanı zorunludur.' : 'First name is required.';
        } else if (trimmedFirst.length > LIMITS.firstName.max) {
            errs.firstName = lang === 'tr' ? `Ad en fazla ${LIMITS.firstName.max} karakter olabilir.` : `Max ${LIMITS.firstName.max} chars.`;
        }

        if (trimmedLast.length > LIMITS.lastName.max) {
            errs.lastName = lang === 'tr' ? `Soyad en fazla ${LIMITS.lastName.max} karakter olabilir.` : `Max ${LIMITS.lastName.max} chars.`;
        }

        if (!trimmedEmail) {
            errs.email = lang === 'tr' ? 'E-posta alanı zorunludur.' : 'Email is required.';
        } else if (trimmedEmail.length > LIMITS.email.max) {
            errs.email = lang === 'tr' ? `E-posta en fazla ${LIMITS.email.max} karakter olabilir.` : `Max ${LIMITS.email.max} chars.`;
        } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(trimmedEmail)) {
            errs.email = lang === 'tr' ? 'Geçerli bir e-posta adresi girin.' : 'Enter a valid email address.';
        }

        if (!password) {
            errs.password = lang === 'tr' ? 'Şifre alanı zorunludur.' : 'Password is required.';
        } else if (password.length < LIMITS.password.min) {
            errs.password =
                lang === 'tr'
                    ? `Şifre en az ${LIMITS.password.min} karakter olmalı.`
                    : `Password must be at least ${LIMITS.password.min} characters.`;
        } else if (password.length > LIMITS.password.max) {
            errs.password = lang === 'tr' ? `Şifre en fazla ${LIMITS.password.max} karakter olabilir.` : `Max ${LIMITS.password.max} chars.`;
        }

        if (Object.keys(errs).length > 0) {
            setFieldErrors(errs);
            setError('');
            return;
        }
        setFieldErrors({});

        setLoading(true);
        setError('');
        try {
            const user = await registerUser(trimmedEmail, password, displayName);
            login(user.email ?? trimmedEmail, displayName, user.uid);
            navigate(afterSignIn(), { replace: true });
        } catch (err: unknown) {
            const e = err as { code?: string; message?: string };
            if (e.code === 'auth/email-already-in-use') {
                setFieldErrors({
                    email:
                        lang === 'tr'
                            ? 'Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.'
                            : 'This email is already registered. Try signing in.',
                });
            } else if (e.code === 'auth/weak-password') {
                setFieldErrors({
                    password:
                        lang === 'tr' ? 'Şifre en az 6 karakter olmalı.' : 'Password must be at least 6 characters.',
                });
            } else if (e.code === 'auth/invalid-email') {
                setFieldErrors({
                    email: lang === 'tr' ? 'Geçersiz e-posta formatı.' : 'Invalid email format.',
                });
            } else if (e.code === 'auth/network-request-failed') {
                setError(lang === 'tr' ? 'Ağ bağlantısı yok.' : 'No internet connection.');
            } else {
                setError((lang === 'tr' ? 'Kayıt yapılamadı: ' : 'Sign up failed: ') + (e.message ?? ''));
            }
        } finally {
            setLoading(false);
        }
    };

    const clearFieldError = (name: string) => {
        if (fieldErrors[name]) {
            setFieldErrors(prev => {
                const next = { ...prev };
                delete next[name];
                return next;
            });
        }
    };

    const inputClass = (hasErr?: boolean) =>
        `w-full rounded-[10px] border bg-ns-surface px-4 py-3 text-base sm:text-sm font-medium text-ns-ink outline-none transition-all placeholder:text-ns-muted focus:bg-ns-bg focus:ring-2 ${
            hasErr
                ? 'border-rose-400 bg-rose-500/8 focus:border-rose-400 focus:ring-rose-400/20'
                : 'border-ns-border focus:border-ns-ink focus:ring-ns-ink'
        }`;

    return (
        <AuthShell
            title={lang === 'tr' ? 'Hesap oluştur' : 'Create your account'}
            subtitle={lang === 'tr' ? 'Kariyer takibine saniyeler içinde ücretsiz başla.' : 'Start tracking your job search free in seconds.'}
        >
            <form onSubmit={handleRegister} className="flex flex-col gap-3.5">
                {error && (
                    <div className="rounded-xl border border-rose-500/25 bg-rose-500/8 px-4 py-3 text-[13px] font-medium text-rose-600">
                        {error}
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label className="mb-1.5 flex items-center justify-between text-[12px] font-medium text-ns-muted">
                            <span>{lang === 'tr' ? 'Ad' : 'First name'} *</span>
                            <span className="font-mono text-[10px] text-ns-muted">{firstName.length}/{LIMITS.firstName.max}</span>
                        </label>
                        <input
                            type="text"
                            value={firstName}
                            maxLength={LIMITS.firstName.max}
                            autoComplete="given-name"
                            onChange={e => { setFirstName(e.target.value); clearFieldError('firstName'); }}
                            className={inputClass(!!fieldErrors.firstName)}
                            placeholder={lang === 'tr' ? 'Adın' : 'Jane'}
                        />
                        {fieldErrors.firstName && (
                            <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1">
                                <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.firstName}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1.5 flex items-center justify-between text-[12px] font-medium text-ns-muted">
                            <span>{lang === 'tr' ? 'Soyad' : 'Last name'}</span>
                            <span className="font-mono text-[10px] text-ns-muted">{lastName.length}/{LIMITS.lastName.max}</span>
                        </label>
                        <input
                            type="text"
                            value={lastName}
                            maxLength={LIMITS.lastName.max}
                            autoComplete="family-name"
                            onChange={e => { setLastName(e.target.value); clearFieldError('lastName'); }}
                            className={inputClass(!!fieldErrors.lastName)}
                            placeholder={lang === 'tr' ? 'Soyadın' : 'Doe'}
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-1.5 block text-[12px] font-medium text-ns-muted">
                        {lang === 'tr' ? 'E-posta' : 'Email'} *
                    </label>
                    <input
                        type="email"
                        value={email}
                        maxLength={LIMITS.email.max}
                        autoComplete="email"
                        onChange={e => { setEmail(e.target.value); clearFieldError('email'); }}
                        className={inputClass(!!fieldErrors.email)}
                        placeholder="ornek@email.com"
                    />
                    {fieldErrors.email && (
                        <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.email}
                        </p>
                    )}
                </div>

                <div>
                    <label className="mb-1.5 flex items-center justify-between text-[12px] font-medium text-ns-muted">
                        <span>{lang === 'tr' ? 'Şifre' : 'Password'} *</span>
                        <span className="font-mono text-[10px] text-ns-muted">{password.length}/{LIMITS.password.max}</span>
                    </label>
                    <div className="relative">
                        <input
                            type={showPass ? 'text' : 'password'}
                            value={password}
                            minLength={LIMITS.password.min}
                            maxLength={LIMITS.password.max}
                            autoComplete="new-password"
                            onChange={e => { setPassword(e.target.value); clearFieldError('password'); }}
                            className={`${inputClass(!!fieldErrors.password)} pr-11`}
                            placeholder={lang === 'tr' ? 'En az 6 karakter' : 'At least 6 characters'}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPass(p => !p)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-ns-muted hover:text-ns-ink cursor-pointer"
                            tabIndex={-1}
                        >
                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    {fieldErrors.password && (
                        <p className="mt-1 text-xs font-medium text-rose-600 flex items-center gap-1">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" /> {fieldErrors.password}
                        </p>
                    )}
                </div>

                <motion.button
                    type="submit"
                    disabled={loading || !email || !password || !firstName}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 w-full ns-btn-primary py-3.5 text-[14.5px] flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {loading
                        ? lang === 'tr'
                            ? 'Hesap oluşturuluyor...'
                            : 'Creating account...'
                        : lang === 'tr'
                          ? 'Hesap Oluştur'
                          : 'Create Account'}
                </motion.button>
            </form>

            <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-ns-border" />
                </div>
                <div className="relative flex justify-center">
                    <span className="bg-ns-bg px-3 text-xs font-medium text-ns-muted">
                        {lang === 'tr' ? 'veya' : 'or'}
                    </span>
                </div>
            </div>

            <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 rounded-full border border-ns-border bg-ns-bg py-3 text-[14px] font-medium text-ns-ink hover:bg-ns-surface transition-colors disabled:opacity-50 cursor-pointer"
            >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.8 29.3 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.3-.1-2.7-.4-4z" />
                    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 16.3 3 9.6 7.9 6.3 14.7z" />
                    <path fill="#4CAF50" d="M24 45c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 36.5 26.9 37 24 37c-5.2 0-9.5-3.2-11.3-7.8l-6.5 5C9.6 40.2 16.3 45 24 45z" />
                    <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.8l6.2 5.2C41.3 36.1 44 30.7 44 24c0-1.3-.1-2.7-.4-4z" />
                </svg>
                {lang === 'tr' ? 'Google ile Kayıt Ol' : 'Continue with Google'}
            </button>

            <p className="mt-5 text-center text-[13.5px] text-ns-muted">
                {lang === 'tr' ? 'Zaten hesabın var mı?' : 'Already have an account?'}{' '}
                <Link to="/login" className="font-medium text-ns-ink hover:opacity-60">
                    {lang === 'tr' ? 'Giriş Yap' : 'Sign In'}
                </Link>
            </p>
            <p className="mt-3 text-center text-[13px] text-ns-muted">
                <Link to="/privacy" className="underline underline-offset-2 hover:text-ns-ink">
                    {lang === 'tr' ? 'Verilerin nasıl saklanıyor?' : 'How your data is kept'}
                </Link>
            </p>
        </AuthShell>
    );
};

export default Register;
