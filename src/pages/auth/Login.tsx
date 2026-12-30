import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';
import { loginUser, loginWithGoogle } from '../../lib/authService';
import { useDocumentTitle } from '../../hooks/useDocumentTitle';
import { safeStorage } from '../../lib/safeStorage';
import { AuthShell } from '../../components/auth/AuthShell';
import { useLanguage } from '../../lib/i18n';
import type { MascotMood } from '../../components/mascots';

const Login = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Giriş Yap' : 'Sign In');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [rememberMe, setRememberMe] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [showPass, setShowPass] = useState(false);
    const [focusField, setFocusField] = useState<'none' | 'email' | 'password'>('none');

    const login = useAppStore(state => state.login);
    const navigate = useNavigate();

    useEffect(() => {
        const saved = safeStorage.get('nextstep-remembered-email');
        if (saved) {
            setEmail(saved);
            setRememberMe(true);
        }
    }, []);

    const mascotMood: MascotMood = error
        ? 'confused'
        : focusField === 'password'
          ? showPass
              ? 'peek'
              : 'coverEyes'
          : loading
            ? 'celebrate'
            : 'idle';

    const mascotCaption =
        focusField === 'password' && !showPass
            ? lang === 'tr'
                ? 'Merak etme, şifrene bakmıyoruz!'
                : "Don't worry, we're covering our eyes!"
            : focusField === 'password' && showPass
              ? lang === 'tr'
                  ? 'Şifre açık, tek gözle kontrol ediyoruz.'
                  : 'Password visible — peeking carefully.'
              : error
                ? lang === 'tr'
                    ? 'Hmm, bilgileri tekrar kontrol edelim.'
                    : "Hmm, let's double-check those details."
                : undefined;

    const handleGoogleLogin = async () => {
        if (loading) return;
        setLoading(true);
        setError('');
        try {
            const user = await loginWithGoogle();
            const name = user.displayName || user.email?.split('@')[0] || (lang === 'tr' ? 'Kullanıcı' : 'User');
            login(user.email ?? '', name, user.uid);
            navigate('/dashboard', { replace: true });
        } catch (err: unknown) {
            const e = err as { code?: string };
            if (e.code !== 'auth/popup-closed-by-user') {
                setError(
                    lang === 'tr'
                        ? 'Google ile giriş yapılamadı. Tekrar deneyin.'
                        : 'Could not sign in with Google. Please try again.'
                );
            }
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (loading) return;
        const trimmedEmail = email.trim();
        if (!trimmedEmail || !password) {
            setError(lang === 'tr' ? 'E-posta ve şifre alanları zorunludur.' : 'Email and password are required.');
            return;
        }
        setLoading(true);
        setError('');
        try {
            const user = await loginUser(trimmedEmail, password);
            if (rememberMe) {
                safeStorage.set('nextstep-remembered-email', trimmedEmail);
            } else {
                safeStorage.remove('nextstep-remembered-email');
            }
            const name = user.displayName || trimmedEmail.split('@')[0];
            login(user.email ?? trimmedEmail, name, user.uid);
            navigate('/dashboard', { replace: true });
        } catch (err: unknown) {
            const e = err as { code?: string };
            if (e.code === 'auth/invalid-credential') {
                setError(lang === 'tr' ? 'E-posta veya şifre hatalı.' : 'Invalid email or password.');
            } else if (e.code === 'auth/too-many-requests') {
                setError(lang === 'tr' ? 'Çok fazla deneme. Lütfen bekleyin.' : 'Too many attempts. Please wait.');
            } else if (e.code === 'auth/network-request-failed') {
                setError(lang === 'tr' ? 'Ağ bağlantısı yok. İnternetinizi kontrol edin.' : 'No internet connection.');
            } else {
                setError(lang === 'tr' ? 'Giriş yapılamadı. Tekrar deneyin.' : 'Sign in failed. Please try again.');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthShell
            title={lang === 'tr' ? 'Tekrar hoş geldin' : 'Welcome back'}
            subtitle={lang === 'tr' ? 'NextStep hesabına giriş yap.' : 'Sign in to your NextStep account.'}
            mascotMood={mascotMood}
            mascotLook={{ x: focusField === 'email' ? Math.min(1, email.length / 18) : 0.4, y: focusField === 'email' ? 0.2 : 0 }}
            mascotCaption={mascotCaption}
        >
            <form onSubmit={handleLogin} className="flex flex-col gap-4">
                {error && (
                    <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-[13px] font-semibold text-rose-700">
                        {error}
                    </div>
                )}

                <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-[#52525b]">
                        {lang === 'tr' ? 'E-posta' : 'Email'}
                    </label>
                    <input
                        type="email"
                        value={email}
                        onFocus={() => setFocusField('email')}
                        onBlur={() => setFocusField('none')}
                        onChange={e => setEmail(e.target.value)}
                        autoComplete="email"
                        inputMode="email"
                        pattern="[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}"
                        className="w-full rounded-xl border border-[#e4e4e7] bg-[#fafafa] px-4 py-3 text-base sm:text-sm font-medium text-[#09090b] outline-none transition-all placeholder:text-[#a1a1aa] focus:border-[#009f93] focus:bg-white focus:ring-2 focus:ring-[#009f93]/15"
                        placeholder="ornek@email.com"
                        required
                    />
                </div>

                <div>
                    <label className="mb-1.5 block text-[12px] font-semibold text-[#52525b]">
                        {lang === 'tr' ? 'Şifre' : 'Password'}
                    </label>
                    <div className="relative">
                        <input
                            type={showPass ? 'text' : 'password'}
                            value={password}
                            onFocus={() => setFocusField('password')}
                            onBlur={() => setFocusField('none')}
                            onChange={e => setPassword(e.target.value)}
                            autoComplete="current-password"
                            minLength={6}
                            className="w-full rounded-xl border border-[#e4e4e7] bg-[#fafafa] px-4 py-3 pr-11 text-base sm:text-sm font-medium text-[#09090b] outline-none transition-all placeholder:text-[#a1a1aa] focus:border-[#009f93] focus:bg-white focus:ring-2 focus:ring-[#009f93]/15"
                            placeholder="••••••••"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowPass(p => !p)}
                            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#71717a] hover:text-[#09090b] transition-colors cursor-pointer"
                            tabIndex={-1}
                            aria-label={showPass ? 'Hide password' : 'Show password'}
                        >
                            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                <div className="flex items-center justify-between pt-0.5">
                    <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                            type="checkbox"
                            checked={rememberMe}
                            onChange={e => setRememberMe(e.target.checked)}
                            className="w-4 h-4 rounded accent-[#009f93] cursor-pointer"
                        />
                        <span className="text-[13px] font-medium text-[#52525b]">
                            {lang === 'tr' ? 'Beni hatırla' : 'Remember me'}
                        </span>
                    </label>
                    <Link
                        to="/forgot-password"
                        className="text-[13px] font-semibold text-[#009f93] hover:text-[#008b80] transition-colors"
                    >
                        {lang === 'tr' ? 'Şifremi unuttum' : 'Forgot password?'}
                    </Link>
                </div>

                <motion.button
                    type="submit"
                    disabled={loading || !email || !password}
                    whileTap={{ scale: 0.98 }}
                    className="mt-2 w-full ns-btn-teal py-3.5 text-[14.5px] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {loading
                        ? lang === 'tr'
                            ? 'Giriş yapılıyor...'
                            : 'Signing in...'
                        : lang === 'tr'
                          ? 'Giriş Yap'
                          : 'Sign In'}
                </motion.button>
            </form>

            <div className="relative my-5">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-[#e4e4e7]" />
                </div>
                <div className="relative flex justify-center">
                    <span className="bg-white px-3 text-xs font-medium text-[#a1a1aa]">
                        {lang === 'tr' ? 'veya' : 'or'}
                    </span>
                </div>
            </div>

            <button
                type="button"
                onClick={handleGoogleLogin}
                disabled={loading}
                className="w-full flex items-center justify-center gap-2.5 rounded-xl border border-[#e4e4e7] bg-white py-3 text-[14px] font-semibold text-[#18181b] hover:bg-[#fafafa] transition-colors disabled:opacity-50 cursor-pointer"
            >
                <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true">
                    <path fill="#FFC107" d="M43.6 20H24v8h11.3C33.6 33.8 29.3 37 24 37c-7.2 0-13-5.8-13-13s5.8-13 13-13c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 12.4 3 3 12.4 3 24s9.4 21 21 21c10.5 0 20-7.5 20-21 0-1.3-.1-2.7-.4-4z" />
                    <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.6 15.1 18.9 12 24 12c3.1 0 5.9 1.1 8.1 2.9l5.7-5.7C34.5 5.1 29.5 3 24 3 16.3 3 9.6 7.9 6.3 14.7z" />
                    <path fill="#4CAF50" d="M24 45c5.2 0 9.9-1.9 13.5-5l-6.2-5.2C29.5 36.5 26.9 37 24 37c-5.2 0-9.5-3.2-11.3-7.8l-6.5 5C9.6 40.2 16.3 45 24 45z" />
                    <path fill="#1976D2" d="M43.6 20H24v8h11.3c-.8 2.3-2.3 4.3-4.3 5.8l6.2 5.2C41.3 36.1 44 30.7 44 24c0-1.3-.1-2.7-.4-4z" />
                </svg>
                {lang === 'tr' ? 'Google ile Giriş Yap' : 'Continue with Google'}
            </button>

            <p className="mt-6 text-center text-[13.5px] text-[#71717a]">
                {lang === 'tr' ? 'Hesabın yok mu?' : "Don't have an account?"}{' '}
                <Link to="/register" className="font-semibold text-[#009f93] hover:text-[#008b80]">
                    {lang === 'tr' ? 'Ücretsiz kayıt ol' : 'Sign up free'}
                </Link>
            </p>
        </AuthShell>
    );
};

export default Login;
