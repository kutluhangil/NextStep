import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { Home, PlusCircle, List, PieChart, Settings, FileText } from 'lucide-react';
import { useLanguage } from '../../lib/i18n';
import { useDark } from '../../hooks/useDark';

export function FloatingDock() {
    const [hovered, setHovered] = useState<string | null>(null);
    const location = useLocation();
    const { t } = useLanguage();
    const isDark = useDark();

    const DOCK_ITEMS = [
        { id: 'home', label: t('nav.dashboard'), icon: Home, path: '/dashboard' },
        { id: 'apps', label: t('nav.applications'), icon: List, path: '/applications' },
        { id: 'add', label: t('nav.add'), icon: PlusCircle, path: '/add' },
        { id: 'analytics', label: t('nav.analytics'), icon: PieChart, path: '/analytics' },
        { id: 'cv', label: t('nav.cv'), icon: FileText, path: '/cv' },
        { id: 'settings', label: t('nav.settings'), icon: Settings, path: '/settings' },
    ];

    return (
        <motion.nav
            initial={{ y: 36, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            aria-label="Workspace navigation"
            className="glass-dock flex items-center gap-1 sm:gap-1.5 rounded-full px-2.5 py-2 sm:px-3 sm:py-2"
        >
            {DOCK_ITEMS.map(item => {
                const Icon = item.icon;
                const isActive =
                    location.pathname === item.path ||
                    (item.path === '/applications' && location.pathname.startsWith('/edit'));

                return (
                    <Link
                        key={item.id}
                        to={item.path}
                        onMouseEnter={() => setHovered(item.id)}
                        onMouseLeave={() => setHovered(null)}
                        aria-label={item.label}
                        className="relative flex items-center justify-center gap-1.5 rounded-full px-3 sm:px-3.5 py-2.5 transition-colors min-w-[44px] min-h-[44px]"
                    >
                        {isActive && (
                            <motion.div
                                layoutId="ns-dock-active"
                                transition={{ type: 'spring', stiffness: 420, damping: 30 }}
                                className="absolute inset-0 rounded-full bg-[#009f93]"
                            />
                        )}

                        <AnimatePresence>
                            {hovered === item.id && !isActive && (
                                <motion.div
                                    initial={{ opacity: 0, y: 8, scale: 0.94 }}
                                    animate={{ opacity: 1, y: -44, scale: 1 }}
                                    exit={{ opacity: 0, y: 8, scale: 0.94 }}
                                    transition={{ type: 'spring', stiffness: 460, damping: 30 }}
                                    className="pointer-events-none absolute -top-1 left-1/2 -translate-x-1/2 rounded-lg bg-[#09090b] px-2.5 py-1 text-[11px] font-semibold text-white shadow-lg whitespace-nowrap"
                                >
                                    {item.label}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <motion.span
                            className="relative z-10 flex items-center gap-1.5"
                            animate={{ y: hovered === item.id && !isActive ? -2 : 0 }}
                            transition={{ type: 'spring', stiffness: 460, damping: 24 }}
                        >
                            <Icon
                                size={19}
                                strokeWidth={isActive ? 2.4 : 2}
                                className={
                                    isActive
                                        ? 'text-white'
                                        : isDark
                                          ? 'text-zinc-400 hover:text-white'
                                          : 'text-zinc-500 hover:text-[#09090b]'
                                }
                            />
                            {isActive && (
                                <span className="hidden md:inline text-[12.5px] font-semibold text-white">
                                    {item.label}
                                </span>
                            )}
                        </motion.span>
                    </Link>
                );
            })}
        </motion.nav>
    );
}
