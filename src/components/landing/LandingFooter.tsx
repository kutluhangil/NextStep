import React from 'react';
import { Link } from 'react-router-dom';
import { Globe, Mail } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { useLanguage } from '../../lib/i18n';

interface LandingFooterProps {
    onAboutClick: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({ onAboutClick }) => {
    const { lang, setLang } = useLanguage();

    return (
        <footer className="bg-[#09090b] text-white border-t border-white/10">
            <div className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-16 pb-10">
                {/* Top Mission Strip (LottieFiles Section 12) */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-12 border-b border-white/10">
                    <div>
                        <h3 className="font-display font-bold text-[26px] sm:text-[32px] tracking-tight leading-tight max-w-[440px]">
                            {lang === 'tr'
                                ? 'İş arama süreci düzenli, şeffaf ve stressiz olmalı.'
                                : 'We believe job tracking should be clear, calm, and yours.'}
                        </h3>
                        <div className="mt-5 flex flex-wrap gap-2.5">
                            <Link
                                to="/register"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-[13px] font-semibold text-white hover:bg-white/10 transition-colors"
                            >
                                {lang === 'tr' ? 'Bireysel ücretsiz' : 'Free for job seekers'}
                            </Link>
                            <button
                                type="button"
                                onClick={() => setLang(lang === 'tr' ? 'en' : 'tr')}
                                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-4 py-2 text-[13px] font-semibold text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
                            >
                                <Globe className="w-3.5 h-3.5 text-[#00ddb3]" />
                                {lang === 'tr' ? 'English' : 'Türkçe'}
                            </button>
                        </div>
                    </div>

                    <a
                        href="mailto:destek@kutluhangil.dev"
                        className="inline-flex items-center gap-2 self-start md:self-auto rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-[13px] font-medium text-zinc-200 hover:border-[#00ddb3]/50 transition-colors"
                    >
                        <Mail className="w-4 h-4 text-[#00ddb3]" />
                        destek@kutluhangil.dev
                    </a>
                </div>

                {/* Multi-Column Links */}
                <div className="py-12 grid grid-cols-2 sm:grid-cols-4 gap-8 text-[13.5px]">
                    <div>
                        <div className="font-display font-bold text-white mb-4">
                            {lang === 'tr' ? 'Ürün' : 'Product'}
                        </div>
                        <ul className="space-y-2.5 text-[#a1a1aa]">
                            <li><a href="#workflow" className="hover:text-white transition-colors">{lang === 'tr' ? 'Başvuru Takibi' : 'Application Tracker'}</a></li>
                            <li><a href="#workflow" className="hover:text-white transition-colors">{lang === 'tr' ? 'Kanban Panosu' : 'Kanban Board'}</a></li>
                            <li><a href="#ats" className="hover:text-white transition-colors">{lang === 'tr' ? 'Yerel ATS Skoru' : 'Local ATS Score'}</a></li>
                            <li><a href="#bento" className="hover:text-white transition-colors">{lang === 'tr' ? 'Analiz & İçgörüler' : 'Analytics'}</a></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-display font-bold text-white mb-4">
                            {lang === 'tr' ? 'Araçlar' : 'Tools'}
                        </div>
                        <ul className="space-y-2.5 text-[#a1a1aa]">
                            <li><Link to="/register" className="hover:text-white transition-colors">{lang === 'tr' ? 'Excel Dışa Aktar' : 'Export to Excel'}</Link></li>
                            <li><Link to="/register" className="hover:text-white transition-colors">{lang === 'tr' ? 'PDF Raporu' : 'PDF Report'}</Link></li>
                            <li><Link to="/register" className="hover:text-white transition-colors">{lang === 'tr' ? 'JSON Yedekleme' : 'JSON Backup'}</Link></li>
                            <li><Link to="/register" className="hover:text-white transition-colors">{lang === 'tr' ? 'Takip Hatırlatma' : 'Follow-up Alerts'}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-display font-bold text-white mb-4">
                            {lang === 'tr' ? 'Hesap' : 'Account'}
                        </div>
                        <ul className="space-y-2.5 text-[#a1a1aa]">
                            <li><Link to="/login" className="hover:text-white transition-colors">{lang === 'tr' ? 'Giriş Yap' : 'Sign In'}</Link></li>
                            <li><Link to="/register" className="hover:text-white transition-colors">{lang === 'tr' ? 'Hesap Oluştur' : 'Create Account'}</Link></li>
                            <li><Link to="/forgot-password" className="hover:text-white transition-colors">{lang === 'tr' ? 'Şifre Sıfırla' : 'Reset Password'}</Link></li>
                        </ul>
                    </div>
                    <div>
                        <div className="font-display font-bold text-white mb-4">
                            {lang === 'tr' ? 'Hakkında' : 'About'}
                        </div>
                        <ul className="space-y-2.5 text-[#a1a1aa]">
                            <li>
                                <button type="button" onClick={onAboutClick} className="hover:text-white transition-colors cursor-pointer">
                                    {lang === 'tr' ? 'NextStep Hakkında' : 'About NextStep'}
                                </button>
                            </li>
                            <li>
                                <a href="https://github.com/kutluhangil/NextStep" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                                    GitHub
                                </a>
                            </li>
                            <li>
                                <a href="mailto:destek@kutluhangil.dev" className="hover:text-white transition-colors">
                                    {lang === 'tr' ? 'Destek' : 'Support'}
                                </a>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#a1a1aa]">
                    <div className="flex items-center gap-4">
                        <BrandMark size={26} inverted />
                        <span>© {new Date().getFullYear()} NextStep</span>
                    </div>
                    <div>
                        {lang === 'tr' ? 'Kutluhan Gül tarafından özenle geliştirildi' : 'Crafted by Kutluhan Gül'}
                    </div>
                </div>
            </div>
        </footer>
    );
};
