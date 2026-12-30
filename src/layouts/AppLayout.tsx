import { motion } from 'framer-motion';
import { Outlet, useLocation } from 'react-router-dom';
import { AppTopBar } from '../components/layout/AppTopBar';
import { useTheme } from '../hooks/useTheme';

/** `demo` is the landing page sandbox, which has no account behind it. */
export default function AppLayout({ demo = false }: { demo?: boolean }) {
    const { pathname } = useLocation();
    useTheme();

    return (
        <div className="min-h-screen w-full bg-ns-bg text-ns-ink">
            <AppTopBar demo={demo} />
            <motion.main key={pathname} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }} className="w-full pb-16">
                <Outlet />
            </motion.main>
        </div>
    );
}
