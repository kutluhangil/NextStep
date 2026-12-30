import type { ReactNode } from 'react';
import { Bell, CalendarDays, Columns3, LayoutList, PieChart, Plus, Search, Settings } from 'lucide-react';
import { STATUSES } from '../shared/statuses';
import { Bar, Chip, Cursor } from '../shared/Bits';
import { Mascot } from '../shared/Mascot';
import { useCopy, useCycle } from '../shared/playback';

const COMPANIES = [
    { name: 'Atlas Oyun', color: '#9b6bff' },
    { name: 'Mavi Fintek', color: '#3a86ff' },
    { name: 'Kuzey Lojistik', color: '#ff7a2f' },
    { name: 'Deniz Sağlık', color: '#00c9a7' },
    { name: 'Ada Eğitim', color: '#ff6bd6' },
];

/** Dark tool rail + top bar shared by the three product previews. */
function Window({ title, active, children }: { title: string; active: number; children: ReactNode }) {
    return (
        <div className="absolute inset-0 bg-white">
            <div className="absolute inset-x-3 top-3 flex h-11 items-center gap-4 rounded-lg bg-[#1c2526] px-4 text-[13px] text-white">
                <span className="h-5 w-5 rounded-md bg-[#00ddb3]" />
                <span className="opacity-60">NextStep /</span><span className="-ml-3 font-medium">{title}</span>
                <span className="ml-auto flex items-center gap-2 rounded-md bg-[#00ddb3] px-3 py-1 font-medium text-[#0b3534]"><Plus size={14} />NS</span>
            </div>
            <div className="absolute left-3 top-[68px] flex w-11 flex-col items-center gap-5 rounded-lg bg-[#1c2526] py-4 text-white/60">
                {[LayoutList, Columns3, Bell, PieChart, Settings].map((Icon, i) => <Icon key={i} size={18} color={i === active ? '#00ddb3' : 'currentColor'} />)}
            </div>
            <div className="absolute bottom-0 left-[72px] right-3 top-[68px]">{children}</div>
        </div>
    );
}

export function ListPreview() {
    const c = useCopy();
    const step = useCycle(5, 1700);
    const jobs = ['UI Engineer', 'React Developer', c('Ürün Tasarımcısı', 'Product Designer'), 'Full-Stack Developer', 'Frontend Developer'];
    return (
        <Window title={c('Başvurular', 'Applications')} active={0}>
            <div className="flex h-11 items-center gap-3 rounded-lg border border-[#e4e4e7] px-4 text-[14px] text-[#71717a]"><Search size={16} />{c('Firma veya pozisyon...', 'Company or role...')}</div>
            <div className="mt-3 flex flex-col gap-2">
                {COMPANIES.map((company, i) => {
                    const status = STATUSES[(i * 2 + (i === step ? 1 : 0)) % STATUSES.length];
                    return (
                        <div key={company.name} className="flex h-[58px] items-center gap-4 rounded-xl px-4 transition-all duration-500" style={{ background: i === step ? '#dff8f3' : '#f7f7f8' }}>
                            <span className="flex h-9 w-9 items-center justify-center rounded-lg text-[16px] font-semibold text-white" style={{ background: company.color }}>{company.name[0]}</span>
                            <span className="w-[230px]"><span className="block text-[15px] font-medium leading-5">{company.name}</span><span className="block text-[12px] text-[#71717a]">{jobs[i]}</span></span>
                            <span className="w-[190px]"><Chip color={status.color}>{c(status.tr, status.en)}</Chip></span>
                            <span className="text-[12px] text-[#71717a]">{12 + i * 3}.01</span>
                            <span className="ml-auto text-[12px] text-[#71717a]">CV v{3 - (i % 3)}</span>
                        </div>
                    );
                })}
            </div>
            <Cursor style={{ left: 420, top: 86 + step * 66 }} />
        </Window>
    );
}

export function KanbanPreview() {
    const c = useCopy();
    const step = useCycle(4, 1700);
    const columns = [STATUSES[0], STATUSES[2], STATUSES[3], STATUSES[5]];
    return (
        <Window title="Kanban" active={1}>
            <div className="flex h-full gap-3">
                {columns.map((col, i) => (
                    <div key={col.en} className="flex-1 rounded-t-xl bg-[#f4f4f5] p-3">
                        <span className="flex items-center gap-2 text-[13px] font-medium"><span className="h-2.5 w-2.5 rounded-full" style={{ background: col.color }} />{c(col.tr, col.en)}</span>
                        <div className="mt-[104px] flex flex-col gap-2">
                            {COMPANIES.slice(i, i + (i === 3 ? 1 : 2)).map(company => (
                                <div key={company.name} className="rounded-lg bg-white p-3" style={{ boxShadow: '0 1px 3px #0000001a' }}>
                                    <span className="block text-[13px] font-medium">{company.name}</span>
                                    <Bar w="60%" h={6} className="mt-2" /><Bar w="36%" h={6} className="mt-2" color={company.color} />
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
            <div className="absolute top-[42px] w-[150px] rounded-lg bg-white p-3" style={{ left: 12 + step * 181, transition: 'left .9s cubic-bezier(.22,1,.36,1)', boxShadow: '0 12px 28px #00000033', outline: '2px solid #00ddb3', transform: 'rotate(-2deg)' }}>
                <span className="block text-[14px] font-medium">Poyraz Medya</span>
                <Bar w="70%" h={6} className="mt-2" /><Bar w="44%" h={6} className="mt-2" color="#ffbf00" />
            </div>
            <Cursor style={{ left: 124 + step * 181, top: 86 }} />
        </Window>
    );
}

export function ReminderPreview() {
    const c = useCopy();
    const step = useCycle(3, 2200);
    const alerts = [
        c('Atlas Oyun: takip tarihi geldi', 'Atlas Oyun: follow-up is due'),
        c('Mavi Fintek: mülakat yarın', 'Mavi Fintek: interview tomorrow'),
        c('Ada Eğitim: yanıt bekliyor', 'Ada Eğitim: waiting for a reply'),
    ];
    return (
        <Window title={c('Takipler', 'Follow-ups')} active={2}>
            <div className="absolute left-0 top-0 h-[352px] w-[410px] rounded-xl bg-[#f7f7f8] p-5">
                <span className="flex items-center gap-2 text-[18px] font-medium"><CalendarDays size={18} />{c('Ocak 2027', 'January 2027')}</span>
                <div className="mt-4 grid grid-cols-7 gap-2">
                    {Array.from({ length: 35 }, (_, i) => {
                        const hot = [9, 18, 26].indexOf(i);
                        return <span key={i} className="flex h-[46px] items-center justify-center rounded-lg text-[13px] transition-all duration-500" style={{ background: hot === step ? '#009f93' : hot >= 0 ? '#b9f3e6' : '#fff', color: hot === step ? '#fff' : i < 4 || i > 34 ? '#c4c4ca' : '#3f3f46' }}>{((i + 27) % 31) + 1}</span>;
                    })}
                </div>
            </div>
            <div className="absolute right-0 top-0 flex w-[285px] flex-col gap-3">
                {alerts.map((text, i) => (
                    <div key={text} className="flex items-center gap-3 rounded-xl p-4 text-[14px] font-medium leading-5 transition-all duration-500" style={{ background: i === step ? '#1c2526' : '#f4f4f5', color: i === step ? '#fff' : '#71717a', transform: i === step ? 'translateX(-14px)' : 'none' }}>
                        <Bell size={18} className="shrink-0" color={i === step ? '#00ddb3' : 'currentColor'} />{text}
                    </div>
                ))}
            </div>
            <div className="absolute bottom-3 right-16"><Mascot id="mint" size={120} mood="wave" /></div>
        </Window>
    );
}
