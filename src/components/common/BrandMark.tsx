interface BrandMarkProps {
    size?: number;
    showWordmark?: boolean;
}

export function BrandMark({ size = 24, showWordmark = true }: BrandMarkProps) {
    return (
        <span className="inline-flex select-none items-center gap-2.5">
            <svg width={size} height={size} viewBox="0 0 36 36" fill="none" aria-hidden="true" className="shrink-0">
                <path d="M7 28C14 28 15.5 22.500 18 18C20.500 13.500 22 8 29 8" stroke="currentColor" strokeWidth="4.500" strokeLinecap="round" />
                <circle cx="29" cy="8" r="4.500" fill="currentColor" />
                <circle cx="7" cy="28" r="4.500" fill="currentColor" />
            </svg>
            {showWordmark && <span className="text-[19px] font-semibold leading-none tracking-[-0.045em]">NextStep</span>}
        </span>
    );
}
