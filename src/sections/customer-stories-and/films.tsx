import { Check, Clock, MapPin, Palette } from 'lucide-react';
import type { CSSProperties } from 'react';
import { Bar, Chip, Confetti, Ring, Spark } from '../shared/Bits';
import { Landscape } from '../shared/Landscape';
import { Mascot } from '../shared/Mascot';
import { STATUSES } from '../shared/statuses';
import { useCopy, useCycle } from '../shared/playback';

const SHADOW = { boxShadow: '0 20px 44px #00000033' };

/** 442×442 scenes, one per scenario. */
function Graduate() {
    const c = useCopy();
    const step = useCycle(12, 500);
    return (
        <div className="absolute inset-0 bg-[#58cc02]">
            <div className="absolute left-[78px] top-[26px] h-[430px] w-[286px] rounded-[34px] bg-white p-6 text-center">
                <Confetti count={8} fall={300} />
                <div className="mt-10 flex justify-center"><Mascot id="mint" size={150} mood="celebrate" /></div>
                <span className="mt-4 block text-[26px] font-semibold text-[#3f9600]">{c('İlk 12 başvuru', 'First 12 applications')}</span>
                <span className="mx-auto mt-5 block h-4 w-full overflow-hidden rounded-full bg-[#e8f7d9]"><span className="block h-full rounded-full bg-[#ffbf00]" style={{ width: `${((step + 1) / 12) * 100}%`, transition: 'width .4s' }} /></span>
                <span className="mt-2 block text-[18px]">{step + 1} / 12</span>
            </div>
        </div>
    );
}
function Switcher() {
    const step = useCycle(3, 1500);
    return (
        <div className="absolute inset-0" style={{ background: 'linear-gradient(150deg,#22b8f0,#5b1cf0)' }}>
            {['#ff8eed', '#ffbf00', '#00ddb3'].map((color, i) => {
                const pos = (i - step + 3) % 3;
                return (
                    <div key={color} className="absolute left-[106px] top-[62px] h-[300px] w-[220px] rounded-2xl bg-white p-6" style={{ ...SHADOW, zIndex: 3 - pos, transform: `translateX(${pos * 44}px) rotate(${pos * 7 - 5}deg) scale(${1 - pos * 0.06})`, transition: 'transform .7s cubic-bezier(.22,1,.36,1)' }}>
                        <span className="flex h-14 w-14 items-center justify-center rounded-xl text-[20px] font-semibold" style={{ background: color }}>v{i + 1}</span>
                        {[90, 70, 84, 50].map((w, n) => <Bar key={n} w={`${w}%`} h={10} className="mt-5" color={n ? '#e4e4e7' : color} />)}
                    </div>
                );
            })}
            <div className="absolute bottom-3 left-3" style={{ zIndex: 5 }}><Mascot id="duo" size={136} mood="wave" /></div>
        </div>
    );
}
function Remote() {
    return (
        <div className="absolute inset-0">
            <div style={{ transform: 'scale(.8007)', transformOrigin: '0 0' }}><Landscape sky={{ from: '#0b57e3', to: '#9fe3ff', sun: '#ffd23f', back: '#38bfa7', mid: '#0a8a78', front: '#075e55' }} /></div>
            {[[60, 70, '#fb2c36'], [184, 150, '#ff7a2f'], [318, 84, '#9b6bff']].map(([x, y, color], i) => <div key={i} className="absolute" style={{ left: Number(x), top: Number(y) }}><MapPin className="ns-bob" style={{ animationDelay: `${-i}s` }} size={64} fill={String(color)} color="#fff" strokeWidth={1.6} /></div>)}
            <div className="absolute bottom-3 left-[128px]"><Mascot id="beats" size={186} mood="wave" /></div>
        </div>
    );
}
function Employed() {
    const c = useCopy();
    return (
        <div className="absolute inset-0 bg-[#ffd9a8]">
            <div className="absolute left-[92px] top-[34px]"><div className="flex h-[210px] w-[258px] flex-col items-center justify-center rounded-[36px] bg-white" style={SHADOW}>
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-[#b9f27c]"><Clock size={42} /></span>
                <span className="mt-3 text-[34px] font-semibold tracking-tight">18:30</span><span className="text-[17px]">{c('Takip zamanı', 'Follow-up time')}</span>
            </div></div>
            <div className="absolute bottom-[-4px] left-[18px]"><Mascot id="tri" size={156} /></div>
            <div className="absolute bottom-[-4px] right-[24px]"><Mascot id="bot" size={150} mood="wave" /></div>
        </div>
    );
}
function Intern() {
    const c = useCopy();
    const step = useCycle(4, 1300);
    return (
        <div className="absolute inset-0 bg-[#ff6bd6]">
            <div className="absolute left-[36px] top-[36px] w-[370px] rounded-3xl bg-white p-4" style={SHADOW}>
                {[0, 2, 3, 5].map((id, i) => (
                    <div key={id} className="flex h-[52px] items-center gap-3 rounded-xl px-3" style={{ background: i === step ? '#ffe3f8' : 'transparent', transition: 'background .3s' }}>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full" style={{ background: i <= step ? '#00c950' : '#e4e4e7' }}><Check size={16} color="#fff" strokeWidth={3} /></span>
                        <Bar w={90} h={9} color="#d4d4d8" /><span className="ml-auto"><Chip color={STATUSES[id].color}>{c(STATUSES[id].tr, STATUSES[id].en)}</Chip></span>
                    </div>
                ))}
            </div>
            <div className="absolute bottom-[-6px] left-[142px]"><Mascot id="star" size={148} mood={step === 3 ? 'celebrate' : 'idle'} /></div>
        </div>
    );
}
function Designer() {
    return (
        <div className="absolute inset-0 bg-[#ffbf00]">
            <Spark x={40} y={50} size={44} color="#fff" /><Spark x={366} y={196} size={34} color="#ff2f8e" delay={-1} />
            <div className="absolute left-[34px] top-[104px]"><div className="ns-sway" style={{ transformOrigin: '50% 50%' } as CSSProperties}><Palette size={150} color="#09090b" fill="#fff" strokeWidth={1.2} /></div></div>
            <div className="absolute right-[40px] top-[36px] rounded-full bg-[#09090b] p-3" style={SHADOW}><Ring value={91} size={140} /></div>
            <div className="absolute bottom-[-4px] right-[58px]"><Mascot id="bot" size={196} mood="celebrate" /></div>
        </div>
    );
}

export function Film({ index }: { index: number }) {
    const Scene = [Graduate, Switcher, Remote, Employed, Intern, Designer][index];
    return <Scene />;
}
