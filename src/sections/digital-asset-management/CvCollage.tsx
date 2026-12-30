import type { CSSProperties } from 'react';
import { Mascot } from '../shared/Mascot';
import { Bar, Ring, Spark } from '../shared/Bits';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';

function Page({ accent, style }: { accent: string; style: CSSProperties }) {
    return (
        <div className="absolute rounded-xl bg-white p-5" style={{ boxShadow: '0 24px 50px #0626204d', ...style }}>
            <div className="flex items-center gap-3"><span className="h-11 w-11 shrink-0 rounded-full" style={{ background: accent }} /><span className="flex flex-col gap-2"><Bar w={92} h={9} color="#09090b" /><Bar w={58} h={7} /></span></div>
            {[0, 1, 2].map(block => (
                <div key={block} className="mt-5 flex flex-col gap-2"><Bar w={64} h={8} color={accent} /><Bar w="100%" h={6} /><Bar w="88%" h={6} /><Bar w={block ? '54%' : '72%'} h={6} /></div>
            ))}
        </div>
    );
}

const Badge = ({ children }: { children: string }) => <span className="absolute bottom-4 left-4 rounded-lg bg-[#dff3ff] px-3.5 py-1.5 text-[20px] font-medium">{children}</span>;

/** 740×740 collage: three CV versions, each on its own tile. */
export function CvCollage() {
    const c = useCopy();
    return (
        <Stage className="asset-collage" width={740} height={740} label={c('Üç farklı CV sürümü', 'Three CV versions')}>
            <div className="absolute left-[24px] top-[318px] h-[290px] w-[386px] overflow-hidden rounded-2xl" style={{ background: 'linear-gradient(150deg,#ffd23f,#ff8a4c)' }}>
                <Page accent="#ff5b3d" style={{ left: 40, top: 40, width: 200, height: 300, transform: 'rotate(-8deg)' }} />
                <div className="absolute bottom-[-6px] right-1"><Mascot id="tri" size={148} /></div>
                <Badge>v1</Badge>
            </div>
            <div className="absolute left-[256px] top-[28px] h-[416px] w-[324px] overflow-hidden rounded-2xl" style={{ background: 'linear-gradient(180deg,#c9f9e9,#00c9a7 60%,#009f93)' }}>
                <div className="ns-bob absolute left-[44px] top-[58px]">
                    <Page accent="#009f93" style={{ position: 'relative', width: 226, height: 326, transform: 'rotate(7deg)' }} />
                </div>
                <div className="absolute right-4 top-4 rounded-full bg-[#09090b] p-1.5"><Ring value={88} size={84} /></div>
                <Badge>v3</Badge>
            </div>
            <div className="absolute left-[382px] top-[490px] h-[218px] w-[300px] overflow-hidden rounded-2xl" style={{ background: 'linear-gradient(140deg,#1b2cff,#5b1cf0)' }}>
                <Page accent="#9b6bff" style={{ left: 104, top: 30, width: 170, height: 260, transform: 'rotate(5deg)' }} />
                <Spark x={36} y={36} size={28} /><Spark x={74} y={92} size={18} color="#ff8eed" delay={-1} />
                <Badge>v2</Badge>
            </div>
        </Stage>
    );
}
