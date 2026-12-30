import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Globe, Moon, Sun, LogOut, Sparkles } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';
import { useDark } from '../../hooks/useDark';
import { logoutUser } from '../../lib/authService';

export const AppTopBar: React.FC = () => {
    const user = useAppStore(s => s.user);
    const theme = useAppStore(s => s.theme);
    const setTheme = useAppStore(s => s.setTheme);
    const mascotMode = useAppStore(s => s.mascotMode);
    const setMascotMode = useAppStore(s => s.setMascotMode);
    const logout = useAppStore(s => s.logout);
    const { lang, setLang } = useLanguage();
    const isDark = useDark();
    const navigate = useNavigate();

    const handleLogout = async () => {
        await logoutUser();
        logout();
        navigate('/', { replace: true });
    };

    const toggleTheme = () => {
        if (theme === 'dark' || (theme === 'system' && isDark)) setTheme('light');
        else setTheme('dark');
    };

    const cycleMascotMode = () => {
        const next = mascotMode === 'active' ? 'calm' : mascotMode === 'calm' ? 'hidden' : 'active';
        setMascotMode(next);
    };

    const initial = (user?.name?.trim()[0] || user?.email?.[0] || 'N').toUpperCase();

    return (
        <header
            className={`sticky top-0 z-40 w-full backdrop-blur-md border-b transition-colors ${
                isDark
                    ? 'bg-[#09090b]/85 border-[#27272a]'
                    : 'bg-white/88 border-[#e4e4e7]'
            }`}
        >
            <div className="mx-auto max-w-[1240px] px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
                <Link to="/dashboard" className="shrink-0">
                    <BrandMark size={28} inverted={isDark} />
                </Link>

                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => navigate('/add')}
                        className="ns-btn-teal inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] cursor-pointer"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">
                            {lang === 'tr' ? 'Yeni Başvuru' : 'New Role'}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={cycleMascotMode}
                        title={
                            lang === 'tr'
                                ? `Maskotlar: ${mascotMode === 'active' ? 'Canlı' : mascotMode === 'calm' ? 'Sakin' : 'Gizli'}`
                                : `Mascots: ${mascotMode}`
                        }
                        className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            mascotMode === 'active'
                                ? isDark
                                    ? 'border-[#00c9a7]/40 bg-[#00c9a7]/15 text-[#00ddb3]'
                                    : 'border-[#009f93]/30 bg-[#009f93]/10 text-[#009f93]'
                                : isDark
                                  ? 'border-[#27272a] bg-[#141416] text-zinc-400 hover:text-white'
                                  : 'border-[#e4e4e7] bg-[#fafafa] text-zinc-500 hover:text-zinc-900'
                        }`}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span className="hidden md:inline">
                            {mascotMode === 'active'
                                ? lang === 'tr'
                                    ? 'Canlı'
                                    : 'Live'
                                : mascotMode === 'calm'
                                  ? lang === 'tr'
                                      ? 'Sakin'
                                      : 'Calm'
                                  : lang === 'tr'
                                    ? 'Gizli'
                                    : 'Off'}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                        className={`inline-flex items-center gap-1 rounded-[10px] border px-2.5 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                            isDark
                                ? 'border-[#27272a] bg-[#141416] text-zinc-200 hover:bg-[#1c1c20]'
                                : 'border-[#e4e4e7] bg-[#fafafa] text-zinc-700 hover:bg-[#f4f4f5]'
                        }`}
                        title={lang === 'tr' ? 'Switch to English' : "Türkçe'ye geç"}
                    >
                        <Globe className="w-3.5 h-3.5 opacity-70" />
                        <span>{lang === 'tr' ? 'TR' : 'EN'}</span>
                    </button>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                        className={`p-2 rounded-[10px] border transition-colors cursor-pointer ${
                            isDark
                                ? 'border-[#27272a] bg-[#141416] text-zinc-200 hover:bg-[#1c1c20]'
                                : 'border-[#e4e4e7] bg-[#fafafa] text-zinc-700 hover:bg-[#f4f4f5]'
                        }`}
                    >
                        {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
                    </button>

                    <div
                        className={`hidden sm:flex items-center gap-2 rounded-full border pl-1.5 pr-3 py-1 ${
                            isDark ? 'border-[#27272a] bg-[#141416]' : 'border-[#e4e4e7] bg-[#fafafa]'
                        }`}
                    >
                        <span className="w-6 h-6 rounded-full bg-[#009f93] text-white text-xs font-bold flex items-center justify-center">
                            {initial}
                        </span>
                        <span className="text-xs font-semibold max-w-[110px] truncate">
                            {user?.name?.split(' ')[0] || (lang === 'tr' ? 'Hesap' : 'Account')}
                        </span>
                    </div>

                    <button
                        type="button"
                        onClick={handleLogout}
                        title={lang === 'tr' ? 'Çıkış Yap' : 'Sign Out'}
                        aria-label={lang === 'tr' ? 'Çıkış Yap' : 'Sign Out'}
                        className={`p-2 rounded-[10px] border transition-colors cursor-pointer ${
                            isDark
                                ? 'border-[#27272a] bg-[#141416] text-zinc-400 hover:text-rose-400 hover:border-rose-500/40'
                                : 'border-[#e4e4e7] bg-[#fafafa] text-zinc-500 hover:text-rose-600 hover:border-rose-200'
                        }`}
                    >
                        <LogOut className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </header>
    );
};
