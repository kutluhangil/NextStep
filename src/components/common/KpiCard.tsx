interface KpiCardProps {
    label: string;
    value: string | number;
}

export function KpiCard({ label, value }: KpiCardProps) {
    return (
        <div className="flex min-h-[132px] flex-col justify-between rounded-2xl bg-ns-surface p-5 sm:min-h-[168px] sm:p-6">
            <span className="text-[14px] leading-5 text-ns-muted">{label}</span>
            <span className="text-[40px] font-medium leading-none tracking-[-0.03em] sm:text-[56px]">{value}</span>
        </div>
    );
}
