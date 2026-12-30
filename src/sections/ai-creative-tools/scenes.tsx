import type { CSSProperties } from 'react';
import { Check, Link2, Mail, Phone } from 'lucide-react';
import { Bar, Ring, Spark } from '../shared/Bits';
import { Landscape } from '../shared/Landscape';
import { Mascot } from '../shared/Mascot';
import { useCopy, useCycle } from '../shared/playback';

const SHADOW = { boxShadow: '0 24px 50px #0000004d' };

function KeywordScene() {
    const step = useCycle(5, 900);
    const words = ['react', 'sql', 'teamwork', 'python', 'agile'];
    return (
        <>
            <Landscape sky={{ from: '#1b2cff', to: '#ff7a9a', sun: '#ffd23f', back: '#ff6b4a', mid: '#e0315a', front: '#7a1250' }} />
            <div className="absolute left-[54px] top-[56px] h-[372px] w-[262px] rounded-2xl bg-white p-6" style={SHADOW}>
                <div className="flex items-center gap-4"><span className="h-14 w-14 rounded-full bg-[#ffbf00]" /><span className="flex flex-col gap-2.5"><Bar w={110} h={11} color="#09090b" /><Bar w={70} /></span></div>
                <div className="mt-7 flex flex-col gap-3.5">
                    {words.map((w, i) => (
                        <span key={w} className="flex items-center gap-3"><Bar w={i % 2 ? 56 : 84} h={9} /><span className="rounded-md px-2.5 py-1 text-[15px] font-medium" style={{ background: i <= step ? '#b9f3e6' : '#f4f4f5', transition: 'background .4s' }}>{w}</span></span>
                    ))}
                </div>
                <span className="ns-scan absolute left-0 top-6 h-1.5 w-full bg-[#00ddb3]" style={{ '--scan': '310px', boxShadow: '0 0 22px 6px #00ddb399' } as CSSProperties} />
            </div>
            <div className="absolute bottom-6 right-6"><Mascot id="bot" size={218} mood="scan" /></div>
        </>
    );
}

function SectionScene() {
    const c = useCopy();
    const step = useCycle(5, 1000);
    const blocks = [c('Deneyim', 'Experience'), c('Eğitim', 'Education'), c('Beceriler', 'Skills'), c('Projeler', 'Projects')];
    const colors = ['#ff8eed', '#ffbf00', '#00ddb3', '#3a86ff'];
    return (
        <>
            <Landscape sky={{ from: '#00a99a', to: '#c9f9e9', sun: '#fff3c4', back: '#3ecfb4', mid: '#0b8f82', front: '#064e49' }} />
            <div className="absolute left-[44px] top-[74px] flex w-[312px] flex-col-reverse gap-3">
                {blocks.map((b, i) => (
                    <span key={b} className="flex h-[76px] items-center justify-between rounded-2xl px-6 text-[25px] font-medium" style={{ background: colors[i], boxShadow: '0 12px 26px #0000002e', opacity: i < step || step === 0 ? 1 : 0.25, transform: i < step || step === 0 ? 'none' : 'translateY(-16px)', transition: 'all .5s cubic-bezier(.22,1,.36,1)' }}>
                        {b}<Check size={28} strokeWidth={3} />
                    </span>
                ))}
            </div>
            <div className="absolute bottom-6 right-4"><Mascot id="tri" size={196} mood={step === 0 ? 'celebrate' : 'idle'} /></div>
        </>
    );
}

function ContactScene() {
    const step = useCycle(3, 1200);
    const nodes = [{ Icon: Mail, x: 66, y: 78, color: '#ffbf00' }, { Icon: Phone, x: 380, y: 62, color: '#00ddb3' }, { Icon: Link2, x: 226, y: 166, color: '#ff8eed' }];
    return (
        <>
            <Landscape sky={{ from: '#1a1040', to: '#8b5cf6', sun: '#ffb3f1', back: '#5b33c9', mid: '#3a1c96', front: '#1d0b56' }} />
            <svg className="absolute inset-0" width="552" height="552" viewBox="0 0 552 552" fill="none"><path className="ns-draw" pathLength="1" d="M118 130 278 218 432 114" stroke="#fff" strokeWidth="5" strokeLinecap="round" /></svg>
            {nodes.map(({ Icon, x, y, color }, i) => (
                <span key={color} className="absolute flex h-[106px] w-[106px] items-center justify-center rounded-[30px]" style={{ left: x, top: y, background: color, transform: `scale(${i === step ? 1.14 : 1})`, transition: 'transform .5s cubic-bezier(.22,1,.36,1)', ...SHADOW }}><Icon size={46} color="#09090b" /></span>
            ))}
            <div className="absolute bottom-4 left-[150px]"><Mascot id="beats" size={236} mood="wave" /></div>
        </>
    );
}

function TipScene() {
    const c = useCopy();
    const step = useCycle(3, 1700);
    const score = [64, 78, 88][step];
    const tips = [c('Profil linkini ekle', 'Add a profile link'), c('Eylem fiilleri kullan', 'Use action verbs')];
    return (
        <>
            <Landscape sky={{ from: '#ff7a2f', to: '#ffe08a', sun: '#fff', back: '#ffb020', mid: '#f0672b', front: '#a8321a' }} />
            <div className="absolute left-[44px] top-[52px] rounded-full bg-[#09090b] p-4" style={SHADOW}><Ring value={score} size={196} /></div>
            <Spark x={270} y={70} size={40} color="#fff" /><Spark x={320} y={150} size={26} color="#ff2f8e" delay={-1} />
            <div className="absolute left-[40px] top-[312px] flex w-[272px] flex-col gap-3">
                {tips.map((t, i) => <span key={t} className="flex items-center gap-3 rounded-2xl bg-white px-4 py-4 text-[18px] font-medium"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: i < step ? '#00c950' : '#e4e4e7', transition: 'background .4s' }}><Check size={18} color="#fff" strokeWidth={3} /></span>{t}</span>)}
            </div>
            <div className="absolute bottom-5 right-0"><Mascot id="star" size={250} mood={step === 2 ? 'celebrate' : 'idle'} /></div>
        </>
    );
}

export function AtsScene({ index }: { index: number }) {
    const Scene = [KeywordScene, SectionScene, ContactScene, TipScene][index];
    return <Scene />;
}
