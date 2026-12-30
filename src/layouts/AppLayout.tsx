import { motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import { AppTopBar } from '../components/layout/AppTopBar';
import { useTheme } from '../hooks/useTheme';

export default function AppLayout() {
    const { pathname } = useLocation();
    useTheme();

    return (
        <div className="min-h-screen w-full bg-ns-bg text-ns-ink">
            <AppTopBar />
            <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="w-full pb-16">
                <Outlet />
            </motion.main>
        </div>
    );
}
