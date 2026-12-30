export interface Sky { from: string; to: string; sun: string; back: string; mid: string; front: string }

/** Layered hills under a ringed sun, 552×552. */
export function Landscape({ sky }: { sky: Sky }) {
    const id = `sky-${sky.from.slice(1)}-${sky.to.slice(1)}`;
    return (
        <svg className="absolute inset-0" width="552" height="552" viewBox="0 0 552 552" preserveAspectRatio="xMidYMid slice">
            <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop stopColor={sky.from} /><stop offset="1" stopColor={sky.to} /></linearGradient></defs>
            <rect width="552" height="552" fill={`url(#${id})`} />
            <g fill={sky.sun}><circle cx="404" cy="210" r="290" opacity=".14" /><circle cx="404" cy="210" r="200" opacity=".22" /><circle cx="404" cy="210" r="112" opacity=".9" className="ns-pulse" style={{ animationDuration: '7s' }} /></g>
            <g fill="#fff">{[[62, 74], [150, 150], [236, 58], [500, 60], [40, 236]].map(([x, y], i) => <circle key={x} className="ns-twinkle" style={{ animationDelay: `${-i * 0.6}s` }} cx={x} cy={y} r="3.5" />)}</g>
            <path d="M0 382c90-60 170-54 262-12s190 30 290-34v216H0Z" fill={sky.back} />
            <path d="M0 440c120-54 210-10 318 0s170-34 234-60v172H0Z" fill={sky.mid} />
            <path d="M0 500c80-30 170-22 268 0s200 6 284-24v76H0Z" fill={sky.front} />
        </svg>
    );
}
