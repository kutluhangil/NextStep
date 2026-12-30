import type { CSSProperties, ReactNode } from 'react';
import { Bell, Briefcase, CalendarDays, Check, FileText, Globe, Hourglass, Mail, Phone, Star, Tag, Wallet } from 'lucide-react';
import type { MascotId, MascotMood } from '../../components/mascots';
import { Mascot } from '../shared/Mascot';
import { Bar, Confetti, Ring, Spark } from '../shared/Bits';
import type { Copy } from '../shared/playback';

export interface Tile {
    name: string;
    bg: string;
    art: ReactNode;
}

const crew = (id: MascotId, mood: MascotMood, size = 130) => (
    <div className="absolute inset-x-0 bottom-3 flex justify-center"><Mascot id={id} mood={mood} size={size} /></div>
);
const center = (node: ReactNode) => <div className="absolute inset-0 flex items-center justify-center">{node}</div>;

/** Three marquee rows of small animated scenes, one per stage or feature. */
export function tileRows(c: Copy): Tile[][] {
    return [
        [
            { name: c('Süreçte', 'In progress'), bg: '#f4f4f5', art: crew('bot', 'walk', 124) },
            { name: c('Teklif alındı', 'Offer received'), bg: 'linear-gradient(140deg,#8b5cf6,#4c1dff)', art: <><Confetti count={12} fall={200} />{crew('star', 'celebrate', 112)}</> },
            { name: c('Takip zamanı', 'Follow-up due'), bg: '#fff1c2', art: center(<div className="ns-sway" style={{ transformOrigin: '50% 0' }}><Bell size={84} fill="#f4b400" color="#0b3534" strokeWidth={1.4} /></div>) },
            { name: c('İK mülakatı', 'HR interview'), bg: '#f4f4f5', art: crew('beats', 'wave', 118) },
            { name: c('ATS puanı 88', 'ATS score 88'), bg: 'linear-gradient(140deg,#1b2cff,#0a0f6b)', art: center(<div className="ns-pulse"><Ring value={88} size={128} /></div>) },
            { name: c('Yanıt yok', 'No reply'), bg: '#f4f4f5', art: center(<div className="ns-flip"><Hourglass size={80} color="#71717a" fill="#ffe08a" strokeWidth={1.4} /></div>) },
            { name: c('Özgeçmiş', 'Resume'), bg: '#e3f0ff', art: center(<div className="relative flex h-[140px] w-[104px] flex-col gap-2 rounded-xl bg-white p-3" style={{ boxShadow: '0 10px 24px #1d4ed833' }}><span className="h-7 w-7 rounded-full bg-[#ff8eed]" />{[90, 70, 84, 56, 76].map((w, i) => <Bar key={i} w={`${w}%`} h={6} color={i ? '#e4e4e7' : '#3a86ff'} />)}<span className="ns-scan absolute left-0 top-2 h-[3px] w-full bg-[#00ddb3]" style={{ '--scan': '120px' } as CSSProperties} /></div>) },
        ],
        [
            { name: c('Teknik mülakat', 'Technical interview'), bg: '#17171c', art: center(<svg width="200" height="110" viewBox="0 0 200 110" fill="none" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round"><path className="ns-draw" pathLength="1" d="M54 18 16 55l38 37" stroke="#00ddb3" /><path className="ns-draw" pathLength="1" d="M146 18l38 37-38 37" stroke="#ff8eed" /><path className="ns-draw" pathLength="1" d="M114 10 86 100" stroke="#ffbf00" /></svg>) },
            { name: c('Olumlu', 'Positive'), bg: '#f4f4f5', art: crew('mint', 'celebrate', 138) },
            { name: c('Takvim', 'Calendar'), bg: 'linear-gradient(180deg,#0fb5ae,#ffd9a8)', art: center(<div className="ns-bob"><CalendarDays size={96} color="#0b3534" fill="#fff" strokeWidth={1.3} /></div>) },
            { name: c('Dönüşüm', 'Conversion'), bg: '#fff3e2', art: center(<div className="flex h-[112px] items-end gap-3">{['#3a86ff', '#ffbf00', '#ff7a2f', '#00ddb3', '#9b6bff'].map((color, i) => <span key={color} className="ns-grow w-7 rounded-lg" style={{ background: color, height: 50 + i * 15, animationDelay: `${-i * 0.4}s` }} />)}</div>) },
            { name: c('Uzaktan', 'Remote'), bg: '#081233', art: <>{center(<div className="ns-spin"><Globe size={104} color="#6fb6ff" strokeWidth={1} /></div>)}<Spark x={46} y={36} /><Spark x={214} y={112} size={26} color="#ff8eed" delay={-1} /></> },
            { name: c('Aşama değişti', 'Stage changed'), bg: '#f4f4f5', art: crew('tri', 'walk', 118) },
            { name: c('Davet geldi', 'Invitation'), bg: '#ffd9f4', art: center(<div className="ns-bob"><Mail size={96} color="#7b1160" fill="#fff" strokeWidth={1.3} /></div>) },
        ],
        [
            { name: c('Vaka çalışması', 'Case study'), bg: '#f4f4f5', art: crew('duo', 'walk', 96) },
            { name: c('Görüşme bekleniyor', 'Awaiting call'), bg: '#d5fbf1', art: center(<div className="ns-sway"><Phone size={80} color="#0b3534" fill="#00ddb3" strokeWidth={1.4} /></div>) },
            { name: c('Maaş aralığı', 'Salary range'), bg: '#f4f4f5', art: center(<div className="ns-bob"><Wallet size={90} color="#0b3534" fill="#ffbf00" strokeWidth={1.3} /></div>) },
            { name: c('Yüksek öncelik', 'High priority'), bg: '#0c0c0f', art: center(<div className="ns-spin"><Star size={92} color="#ffbf00" fill="#ffbf00" /></div>) },
            { name: c('Tam zamanlı', 'Full time'), bg: '#f4f4f5', art: center(<div className="ns-bob"><Briefcase size={88} color="#3b1a07" fill="#ff7a2f" strokeWidth={1.3} /></div>) },
            { name: c('Etiketler', 'Tags'), bg: '#ece4ff', art: center(<div className="ns-sway"><Tag size={84} color="#2c1466" fill="#9b6bff" strokeWidth={1.3} /></div>) },
            { name: c('Kabul', 'Accepted'), bg: '#c8f7d4', art: center(<div className="ns-pulse flex h-[104px] w-[104px] items-center justify-center rounded-full bg-[#00c950]"><Check size={60} color="#fff" strokeWidth={3.4} /></div>) },
            { name: c('Ön yazı', 'Cover letter'), bg: '#f4f4f5', art: center(<div className="ns-bob"><FileText size={88} color="#0b3534" fill="#8ec5ff" strokeWidth={1.2} /></div>) },
        ],
    ];
}
