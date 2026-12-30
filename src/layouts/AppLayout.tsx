import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { FloatingDock } from '../components/common/FloatingDock';
import { AppTopBar } from '../components/layout/AppTopBar';
import { useTheme } from '../hooks/useTheme';
import { useDark } from '../hooks/useDark';

export default function AppLayout() {
    const location = useLocation();
    useTheme();
    const isDark = useDark();

    return (
        <div
            className={`relative min-h-screen w-full transition-colors ${
                isDark ? 'bg-[#09090b] text-[#fafafa] [color-scheme:dark]' : 'bg-white text-[#09090b]'
            }`}
        >
            <AppTopBar />

            <main className="relative z-0 w-full pb-28">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="w-full"
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>

            <div className="fixed bottom-5 sm:bottom-6 left-1/2 z-50 -translate-x-1/2 max-w-[calc(100%-1.5rem)]">
                <FloatingDock />
            </div>
        </div>
    );
}
