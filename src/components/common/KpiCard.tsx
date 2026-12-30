import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';

interface KpiCardProps {
    label: string;
    value: string | number;
    color: string;
    icon: LucideIcon;
    delay?: number;
}

export function KpiCard({ label, value, color, icon: Icon, delay = 0 }: KpiCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.35 }}
            className="flex min-h-[132px] flex-col justify-between rounded-[24px] p-5 text-[#09090b] sm:min-h-[168px] sm:p-6"
            style={{ backgroundColor: color }}
        >
            <div className="flex items-start justify-between gap-2">
                <span className="text-[14px] font-medium leading-5 sm:text-[15px]">{label}</span>
                <Icon className="h-6 w-6 shrink-0" strokeWidth={1.8} />
            </div>
            <span className="font-display text-[40px] font-medium leading-none tracking-[-0.04em] sm:text-[56px]">{value}</span>
        </motion.div>
    );
}
