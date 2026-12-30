import { useRef, useState } from 'react';
import type { MascotId } from '../../components/mascots';
import { Mascot } from '../shared/Mascot';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';

// Positions on the 600×400 artboard, back row first.
const CREW: { id: MascotId; size: number; left: number; bottom: number }[] = [
    { id: 'star', size: 254, left: 156, bottom: 72 },
    { id: 'beats', size: 182, left: 76, bottom: 32 },
    { id: 'tri', size: 190, left: 418, bottom: 30 },
    { id: 'duo', size: 200, left: 300, bottom: 30 },
    { id: 'mint', size: 200, left: 184, bottom: 26 },
    { id: 'bot', size: 166, left: -4, bottom: 28 },
];

export function HeroCrew() {
    const box = useRef<HTMLDivElement>(null);
    const [look, setLook] = useState({ x: 0, y: 0 });
    const [active, setActive] = useState<MascotId | null>(null);
    const c = useCopy();

    const tips: Record<MascotId, string> = {
        bot: c('CV puanını ben hesaplarım!', 'I score your CV!'),
        beats: c('Mülakata hazır mıyız?', 'Ready for the interview?'),
        star: c('Teklif gelince kutlarız!', 'We party when the offer lands!'),
        mint: c('Takip tarihini unutmam!', 'I never forget a follow-up!'),
        duo: c('Sayılara biz bakarız!', 'We watch the numbers!'),
        tri: c('Sıradaki aşamaya geçelim!', 'On to the next stage!'),
    };

    return (
        <div
            ref={box}
            className="motion"
            onMouseMove={e => {
                const r = box.current?.getBoundingClientRect();
                if (r) setLook({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
            }}
            onMouseLeave={() => setLook({ x: 0, y: 0 })}
        >
            <Stage width={600} height={400} label={c('NextStep ekibinin renkli karakterleri', 'The colorful NextStep crew')} style={{ overflow: 'visible' }}>
                {CREW.map(m => (
                    <div key={m.id} className="absolute" style={{ left: m.left, bottom: m.bottom }}>
                        <Mascot
                            id={m.id}
                            size={m.size}
                            lookAt={look}
                            mood={active === m.id ? 'celebrate' : 'idle'}
                            onClick={() => setActive(active === m.id ? null : m.id)}
                        />
                    </div>
                ))}
                {active && (
                    <span key={active} className="ns-pop absolute left-[190px] top-[-14px] rounded-2xl bg-[#09090b] px-4 py-2 text-[15px] font-medium text-white">
                        {tips[active]}
                    </span>
                )}
            </Stage>
        </div>
    );
}
