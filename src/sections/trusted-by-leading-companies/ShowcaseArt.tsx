import type { CSSProperties, ReactNode } from 'react';
import { Bell, Check } from 'lucide-react';
import { Mascot } from '../shared/Mascot';
import { Bar, Confetti, Ring, Spark } from '../shared/Bits';
import type { Copy } from '../shared/playback';

const Badge = ({ x, y, size, bg, children, delay = 0 }: { x: number; y: number; size: number; bg: string; children: ReactNode; delay?: number }) => (
    <div className="absolute" style={{ left: x, top: y }}>
        <div className="ns-bob flex items-start justify-center overflow-hidden rounded-full" style={{ width: size, height: size, background: bg, animationDelay: `${delay}s` }}>
            {children}
        </div>
    </div>
);

export function Track() {
    return (
        <>
            <Badge x={26} y={40} size={142} bg="#0b57e3"><div className="pt-3"><Mascot id="star" size={128} mood="wave" /></div></Badge>
            <Badge x={186} y={108} size={142} bg="#0b57e3" delay={-1}><div className="pt-6"><Mascot id="mint" size={122} /></div></Badge>
            <Badge x={14} y={208} size={142} bg="#0b57e3" delay={-2}><div className="pt-4"><Mascot id="beats" size={122} /></div></Badge>
        </>
    );
}

export function Board({ c }: { c: Copy }) {
    const columns = [
        { name: c('Süreçte', 'Applied'), color: '#3a86ff', cards: 3 },
        { name: c('Mülakat', 'Interview'), color: '#ff7a2f', cards: 2 },
        { name: c('Teklif', 'Offer'), color: '#ff6bd6', cards: 1 },
    ];
    return (
        <div className="absolute flex gap-3" style={{ left: -34, top: 20, transform: 'rotate(-12deg)' }}>
            {columns.map((col, i) => (
                <div key={col.name} className="ns-bob flex w-[136px] flex-col gap-3 rounded-2xl p-3" style={{ background: '#1d1930', height: 330, marginTop: i * 26, animationDelay: `${-i}s` }}>
                    <span className="flex items-center gap-2 text-[14px] font-medium text-white"><span className="h-3 w-3 rounded-full" style={{ background: col.color }} />{col.name}</span>
                    {Array.from({ length: col.cards }, (_, n) => (
                        <span key={n} className="flex flex-col gap-2 rounded-xl p-3" style={{ background: n ? '#fdf0dc' : col.color }}>
                            <Bar w="70%" color={n ? '#17132a' : '#fff'} /><Bar w="45%" color={n ? '#17132a55' : '#ffffff99'} />
                        </span>
                    ))}
                </div>
            ))}
        </div>
    );
}

export function Score() {
    return (
        <>
            <Confetti count={10} fall={340} />
            <div className="ns-bob absolute left-[70px] top-[42px] h-[270px] w-[184px] rounded-2xl bg-white p-5" style={{ boxShadow: '0 20px 50px #0b1a6955' }}>
                <div className="flex items-center gap-3"><span className="h-11 w-11 rounded-full bg-[#ffbf00]" /><span className="flex flex-col gap-2"><Bar w={70} color="#09090b" /><Bar w={46} /></span></div>
                <div className="mt-6 flex flex-col gap-3">{[100, 84, 92, 60, 96, 72, 88].map((w, i) => <Bar key={i} w={`${w}%`} color={i % 3 ? '#e4e4e7' : '#8ec5ff'} />)}</div>
                <span className="ns-scan absolute left-0 top-4 h-1 w-full bg-[#00ddb3]" style={{ '--scan': '226px', boxShadow: '0 0 18px 4px #00ddb399' } as CSSProperties} />
            </div>
            <div className="absolute left-[186px] top-[214px] rounded-full bg-[#09090b] p-2"><Ring value={88} size={96} /></div>
        </>
    );
}

export function Remind({ c }: { c: Copy }) {
    return (
        <>
            <Spark x={36} y={50} size={30} color="#b6ffe9" /><Spark x={258} y={86} size={24} color="#ffd23f" delay={-1} /><Spark x={40} y={260} size={20} color="#ffd23f" delay={-0.5} />
            <div className="absolute left-[56px] top-[64px] w-[208px] overflow-hidden rounded-[22px] bg-white" style={{ boxShadow: '0 20px 40px #003b3680' }}>
                <div className="bg-[#ff5b3d] py-3 text-center text-[18px] font-medium text-white">{c('Ocak', 'January')}</div>
                <div className="grid grid-cols-5 gap-2 p-4">
                    {Array.from({ length: 20 }, (_, i) => (
                        <span key={i} className="flex aspect-square items-center justify-center rounded-lg text-[14px]" style={{ background: i === 12 ? '#009f93' : '#f1f5f4', color: i === 12 ? '#fff' : '#5b6b68' }}>{i + 4}</span>
                    ))}
                </div>
            </div>
            <div className="absolute left-[206px] top-[36px]"><div className="ns-sway flex h-20 w-20 items-center justify-center rounded-full bg-[#ffd23f]" style={{ transformOrigin: '50% 0' }}><Bell size={40} fill="#0b3534" color="#0b3534" /></div></div>
        </>
    );
}

export function Insight() {
    return (
        <>
            <svg className="absolute" width="320" height="330" viewBox="0 0 320 330" fill="none">
                <circle cx="236" cy="82" r="54" fill="#ffd23f" className="ns-pulse" />
                {[[34, 90, '#3b0f0a'], [98, 140, '#ff5b3d'], [162, 200, '#3b0f0a'], [226, 160, '#ff5b3d']].map(([x, h, fill], i) => (
                    <rect key={i} className="ns-grow" style={{ transformBox: 'fill-box', animationDelay: `${-i * 0.5}s` }} x={x} y={320 - Number(h)} width="52" height={h} rx="12" fill={String(fill)} />
                ))}
                <path className="ns-draw" pathLength="1" d="M20 214 C80 190 96 120 150 128 S230 60 300 26" stroke="#fff" strokeWidth="9" strokeLinecap="round" />
            </svg>
            <div className="absolute left-[8px] top-[26px]"><Mascot id="duo" size={98} mood="celebrate" /></div>
        </>
    );
}

export function Offer({ c }: { c: Copy }) {
    return (
        <>
            <Confetti count={12} fall={360} />
            <div className="absolute left-[40px] top-[60px]"><div className="ns-bob"><div className="flex h-[190px] w-[240px] flex-col items-center gap-3 rounded-2xl bg-white pt-6">
                <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#00c950]"><Check size={34} color="#fff" strokeWidth={3} /></span>
                <span className="text-[24px] font-medium">{c('Teklif geldi!', 'Offer in!')}</span>
                <Bar w={120} />
            </div></div></div>
            <svg className="absolute left-[24px] top-[180px]" width="272" height="160" viewBox="0 0 272 160">
                <path d="M0 20 136 104 272 20V140a20 20 0 0 1-20 20H20a20 20 0 0 1-20-20Z" fill="#ffbf00" />
                <path d="M0 146 104 84h64l104 62a20 20 0 0 1-20 14H20a20 20 0 0 1-20-14Z" fill="#ffd95a" />
            </svg>
        </>
    );
}
