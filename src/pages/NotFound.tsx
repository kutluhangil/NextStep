import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { BotMascot, DuoMascot } from '../components/mascots';
import { BrandMark } from '../components/common/BrandMark';

const NotFound = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? '404 — Sayfa Bulunamadı' : '404 — Page Not Found');

    return (
        <div className="min-h-screen w-full bg-[#fafafa] text-[#09090b] flex flex-col items-center justify-center px-5 py-12">
            <div className="mb-8">
                <Link to="/">
                    <BrandMark size={30} />
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[480px] rounded-[28px] border border-[#e4e4e7] bg-white p-8 sm:p-10 text-center shadow-sm"
            >
                <div className="flex items-end justify-center gap-2 mb-4">
                    <BotMascot size={86} mood="confused" />
                    <DuoMascot size={86} mood="confused" />
                </div>

                <span className="inline-block rounded-full bg-[#009f93]/10 text-[#009f93] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                    404
                </span>
                <h1 className="mt-3 font-display font-bold text-3xl tracking-tight text-[#09090b]">
                    {lang === 'tr' ? 'Sayfa bulunamadı' : 'Page not found'}
                </h1>
                <p className="mt-2 text-sm text-[#71717a] leading-relaxed">
                    {lang === 'tr'
                        ? 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.'
                        : "The page you're looking for might have moved or no longer exists."}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-2.5 justify-center">
                    <Link to="/" className="ns-btn-teal px-6 py-3 text-sm">
                        {lang === 'tr' ? 'Ana Sayfaya Dön' : 'Back to Home'}
                    </Link>
                    <button
                        type="button"
                        onClick={() => window.history.back()}
                        className="ns-btn-outline px-6 py-3 text-sm cursor-pointer"
                    >
                        ← {lang === 'tr' ? 'Geri Git' : 'Go Back'}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default NotFound;
