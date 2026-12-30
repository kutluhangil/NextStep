import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { BrandMark } from '../components/common/BrandMark';

const NotFound = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? '404 — Sayfa Bulunamadı' : '404 — Page Not Found');

    return (
        <div data-theme="light" className="min-h-screen w-full bg-ns-bg text-ns-ink flex flex-col items-center justify-center px-5 py-12">
            <div className="mb-8">
                <Link to="/">
                    <BrandMark size={30} />
                </Link>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[480px] text-center"
            >
                <span className="text-sm text-ns-muted">
                    404
                </span>
                <h1 className="mt-3 ns-page-title text-ns-ink">
                    {lang === 'tr' ? 'Sayfa bulunamadı' : 'Page not found'}
                </h1>
                <p className="mt-2 text-[17px] text-ns-muted leading-relaxed">
                    {lang === 'tr'
                        ? 'Aradığın sayfa taşınmış ya da hiç var olmamış olabilir.'
                        : "The page you're looking for might have moved or no longer exists."}
                </p>

                <div className="mt-7 flex flex-col sm:flex-row gap-2.5 justify-center">
                    <Link to="/" className="ns-btn-primary px-6 py-3 text-sm">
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
