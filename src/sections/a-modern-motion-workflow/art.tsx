import type { ReactNode } from 'react';
import { Bell, CalendarDays, ChevronDown, Download, FileText, Home, LayoutList, PieChart, Plus, Settings, Tag, UserRound, Wallet } from 'lucide-react';
import type { MascotId } from '../../components/mascots';
import { Bar, Chip, Cursor, Spark } from '../shared/Bits';
import { Mascot } from '../shared/Mascot';
import { STATUSES } from '../shared/statuses';
import { useCopy, useCycle } from '../shared/playback';

const FRAME = { border: '1px solid #dfe3ea', boxShadow: '0 10px 30px #1018280f' };

/** 856×551: the signed-in dashboard, bleeding off the right edge. */
export function WorkspaceArt() {
    const c = useCopy();
    const walkers: { id: MascotId; x: number }[] = [{ id: 'bot', x: 40 }, { id: 'beats', x: 170 }, { id: 'star', x: 310 }, { id: 'mint', x: 470 }, { id: 'tri', x: 620 }];
    const stats = [
        { label: c('Toplam', 'Total'), value: 24, color: '#00ddb3' },
        { label: c('Aktif süreç', 'Active'), value: 9, color: '#ffbf00' },
        { label: c('Mülakat', 'Interviews'), value: 5, color: '#ff8eed' },
        { label: c('Teklif', 'Offers'), value: 2, color: '#3a86ff' },
    ];
    const rows = [['Atlas Oyun', 'UI Engineer', 3], ['Mavi Fintek', 'React Developer', 5], ['Ada Eğitim', 'Frontend Developer', 1]] as const;
    return (
        <div className="absolute left-8 top-0 h-[560px] w-[840px] overflow-hidden rounded-tl-2xl bg-white" style={FRAME}>
            <div className="flex h-14 items-center gap-3 border-b border-[#eceef2] px-6">
                <span className="h-7 w-7 rounded-lg bg-[#009f93]" /><span className="text-[17px] font-semibold">NextStep</span>
                <span className="ml-auto mr-6 flex items-center gap-1.5 rounded-lg bg-[#009f93] px-3 py-2 text-[13px] font-medium text-white"><Plus size={14} />{c('Yeni başvuru', 'New application')}</span>
            </div>
            <div className="px-6 pt-5">
                <span className="text-[28px] font-medium">{c('Merhaba, Deniz', 'Hello, Deniz')}</span>
                <div className="relative mt-3 h-[118px] w-[790px] overflow-hidden rounded-2xl bg-[#e2f8f3]">
                    {walkers.map((w, i) => (
                        <div key={w.id} className="absolute bottom-2 transition-transform" style={{ left: w.x }}><Mascot id={w.id} size={i === 2 ? 78 : 72} mood="walk" /></div>
                    ))}
                </div>
                <div className="mt-4 flex w-[790px] gap-3">
                    {stats.map(s => (
                        <div key={s.label} className="flex-1 rounded-xl p-4" style={{ background: s.color }}>
                            <span className="block text-[13px]">{s.label}</span><span className="block text-[34px] font-medium leading-10">{s.value}</span>
                        </div>
                    ))}
                </div>
                <div className="mt-4 w-[790px]">
                    {rows.map(([name, role, status]) => (
                        <div key={name} className="flex h-[52px] items-center border-b border-[#f1f2f5] text-[14px]">
                            <span className="w-[210px] font-medium">{name}</span><span className="w-[220px] text-[#71717a]">{role}</span>
                            <Chip color={STATUSES[status].color}>{c(STATUSES[status].tr, STATUSES[status].en)}</Chip>
                        </div>
                    ))}
                </div>
            </div>
            <div className="absolute bottom-6 left-[250px] flex items-center gap-2 rounded-full bg-white p-2" style={{ boxShadow: '0 10px 34px #10182833' }}>
                <span className="flex items-center gap-2 rounded-full bg-[#009f93] px-4 py-2.5 text-[13px] font-medium text-white"><Home size={16} />{c('Anasayfa', 'Home')}</span>
                {[LayoutList, Plus, PieChart, FileText, Settings].map((Icon, i) => <span key={i} className="p-2.5 text-[#71717a]"><Icon size={17} /></span>)}
            </div>
        </div>
    );
}

/** 508×185: envelope with a rotating list of export formats. */
export function ExportArt() {
    const step = useCycle(3, 1600);
    const formats = ['Excel', 'PDF', 'JSON'];
    return (
        <>
            <Spark x={56} y={26} size={22} color="#00ddb3" /><Spark x={250} y={132} size={30} color="#00ddb3" delay={-1} /><Spark x={182} y={16} size={16} color="#3a86ff" delay={-0.6} />
            <svg className="absolute left-[70px] top-[22px]" width="176" height="160" viewBox="0 0 176 160">
                <g className="ns-bob">
                    <rect x="44" y="6" width="74" height="100" rx="8" fill="#fff" stroke="#d6dae2" transform="rotate(-14 80 56)" />
                    <rect x="66" y="4" width="74" height="100" rx="8" fill="#c7cbd4" transform="rotate(12 100 54)" />
                    <circle cx="86" cy="62" r="20" fill="#3a5bff" /><path d="m76 62 7 7 13-14" stroke="#fff" strokeWidth="5" fill="none" strokeLinecap="round" />
                </g>
                <path d="M8 58 88 112l80-54v88a12 12 0 0 1-12 12H20a12 12 0 0 1-12-12Z" fill="#00c9a7" />
                <path d="m8 150 60-52h40l60 52a12 12 0 0 1-12 8H20a12 12 0 0 1-12-8Z" fill="#6ff0d5" />
            </svg>
            <Download className="absolute left-[304px] top-[76px]" size={36} strokeWidth={1.8} />
            <div className="absolute left-[352px] top-[14px] h-[160px] w-[130px] overflow-hidden" style={{ maskImage: 'linear-gradient(transparent,#000 40%,#000 60%,transparent)' }}>
                <div style={{ transform: `translateY(${54 - (step + 1) * 52}px)`, transition: 'transform .6s cubic-bezier(.22,1,.36,1)' }}>
                    {[formats[2], ...formats, formats[0]].map((f, i) => <span key={i} className="flex h-[52px] items-center text-[26px] font-medium">{f}</span>)}
                </div>
            </div>
        </>
    );
}

/** 508×185: status picker cycling through real stages. */
export function StatusArt() {
    const c = useCopy();
    const step = useCycle(4, 1500);
    const list = [STATUSES[0], STATUSES[2], STATUSES[3], STATUSES[5]];
    return (
        <>
            <div className="absolute bottom-[-10px] left-[18px]"><Mascot id="mint" size={122} mood="wave" /></div>
            <div className="absolute bottom-[-8px] left-[124px]"><Mascot id="star" size={118} mood={step === 3 ? 'celebrate' : 'idle'} /></div>
            <div className="absolute left-[242px] top-[2px] w-[222px] rounded-t-xl bg-white p-2">
                {list.map((s, i) => (
                    <span key={s.en} className="flex h-[44px] items-center gap-3.5 rounded-lg px-3 text-[16px] font-medium" style={{ background: i === step ? '#eceef2' : 'transparent', transition: 'background .3s' }}>
                        <span className="h-4 w-4 rounded-full" style={{ background: s.color }} />{c(s.tr, s.en)}
                    </span>
                ))}
            </div>
        </>
    );
}

function Field({ label, value, icon }: { label: string; value: string; icon?: ReactNode }) {
    return (
        <span className="mb-4 block">
            <span className="mb-2 block text-[15px] text-[#52525b]">{label}</span>
            <span className="flex h-[46px] items-center justify-between rounded-xl border border-[#dfe3ea] bg-[#f5f6f8] px-4 text-[18px]">{value}{icon}</span>
        </span>
    );
}

/** 682×297: the add-application form filling itself in. */
export function FormArt() {
    const c = useCopy();
    const step = useCycle(18, 170);
    const role = c('Ürün Tasarımcısı', 'Product Designer');
    return (
        <>
            <div className="absolute left-8 top-0 h-[320px] w-[440px] bg-white px-6 pt-2">
                <span className="mb-3 block text-[19px] font-medium">{c('Yeni başvuru', 'New application')}</span>
                <Field label={c('Pozisyon', 'Position')} value={`${role.slice(0, step + 1)}|`} />
                <Field label={c('Durum', 'Status')} value={c('Süreçte', 'In progress')} icon={<ChevronDown size={18} />} />
                <Field label={c('CV sürümü', 'CV version')} value="v3" icon={<ChevronDown size={18} />} />
            </div>
            <div className="absolute left-[492px] top-[12px] flex gap-3">
                {['#3a86ff', '#ff8eed', '#ffbf00'].map((color, i) => <span key={color} className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ background: i ? '#fff' : '#dcebff' }}><span className="h-6 w-6 rounded-md" style={{ background: color }} /></span>)}
            </div>
            <div className="absolute left-[492px] top-[78px] h-[240px] w-[220px] rounded-tl-xl bg-[#1c2526] p-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#00ddb3] text-[20px] font-semibold">A</span>
                <span className="mt-4 block text-[17px] font-medium text-white">Atlas Oyun</span>
                <span className="mt-1 block h-5 text-[14px] text-[#a1a1aa]">{role.slice(0, step + 1)}</span>
                <span className="mt-4 inline-flex text-white"><Chip color="#2d7ff9">{c('Süreçte', 'In progress')}</Chip></span>
                <Bar w="80%" color="#38474a" className="mt-5" /><Bar w="50%" color="#38474a" className="mt-3" />
            </div>
            <Cursor style={{ left: 446, top: step > 9 ? 120 : 76 }} />
        </>
    );
}

/** 682×297: list on the left, the chosen detail of one record on the right. */
export function DetailArt({ tab }: { tab: number }) {
    const c = useCopy();
    const details = [
        { icon: Wallet, color: '#ffbf00', title: c('Maaş aralığı', 'Salary range'), big: '60–85K TRY', small: c('Aylık', 'Monthly') },
        { icon: UserRound, color: '#ff8eed', title: c('İK kişisi', 'HR contact'), big: 'Ece K.', small: 'ik@ornek.com' },
        { icon: FileText, color: '#3a86ff', title: c('Mülakat notu', 'Interview note'), big: c('Portföy soruldu', 'Asked for portfolio'), small: c('2. tur: vaka çalışması', 'Round 2: case study') },
        { icon: Tag, color: '#9b6bff', title: c('Etiketler', 'Tags'), big: 'react · remote', small: c('Listede süz', 'Filter the list') },
        { icon: CalendarDays, color: '#00ddb3', title: c('Takip tarihi', 'Follow-up date'), big: c('16 Ocak', 'January 16'), small: c('Günü gelince bildirim', 'Alert on the day') },
    ];
    const d = details[tab];
    return (
        <>
            <div className="absolute left-8 top-0 h-[300px] w-[300px] rounded-t-xl bg-white p-4" style={FRAME}>
                <span className="mb-3 flex items-center gap-2 text-[15px] font-medium"><LayoutList size={16} color="#009f93" />{c('Başvurular', 'Applications')}</span>
                {['Atlas Oyun', 'Mavi Fintek', 'Kuzey Lojistik', 'Ada Eğitim'].map((name, i) => (
                    <span key={name} className="flex h-10 items-center gap-3 rounded-lg px-3 text-[15px]" style={{ background: i ? 'transparent' : '#e2f8f3' }}><span className="h-5 w-5 rounded" style={{ background: ['#9b6bff', '#3a86ff', '#ff7a2f', '#ff6bd6'][i] }} />{name}</span>
                ))}
            </div>
            <div key={tab} className="ns-pop absolute left-[352px] top-0 h-[300px] w-[298px] rounded-t-xl bg-white p-5" style={FRAME}>
                <span className="flex items-center gap-2 text-[15px] font-medium"><d.icon size={16} />{d.title}<Bell className="ml-auto" size={15} color="#a1a1aa" /></span>
                <div className="mt-4 flex h-[150px] flex-col justify-end overflow-hidden rounded-xl p-4" style={{ background: d.color }}>
                    <d.icon size={44} strokeWidth={1.5} /><span className="mt-3 text-[23px] font-medium leading-7">{d.big}</span><span className="text-[14px]">{d.small}</span>
                </div>
            </div>
        </>
    );
}
