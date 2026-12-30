import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Languages } from 'lucide-react';
import { BrandMark } from '../common/BrandMark';
import { MascotAvatar, type MascotId, type MascotMood } from '../mascots';
import { Landscape } from '../../sections/shared/Landscape';
import { useLanguage } from '../../lib/i18n';

interface AuthShellProps {
    title: string;
    subtitle: string;
    mascotMood?: MascotMood;
    mascotLook?: { x: number; y: number };
    mascotCaption?: string;
    children: ReactNode;
}

// Widths and offsets are percentages of the panel, back row first.
const CREW: { id: MascotId; width: number; left: number; bottom: number }[] = [
    { id: 'star', width: 42, left: 30, bottom: 13 },
    { id: 'tri', width: 30, left: 67, bottom: 5 },
    { id: 'beats', width: 30, left: 4, bottom: 6 },
    { id: 'mint', width: 32, left: 40, bottom: 3 },
    { id: 'bot', width: 27, left: 19, bottom: 2 },
];

/** Only the characters that have hands over their eyes react to the password field. */
const COVERS_EYES: MascotId[] = ['bot', 'beats'];

export function AuthShell({ title, subtitle, mascotMood = 'idle', mascotLook = { x: 0.4, y: 0 }, mascotCaption, children }: AuthShellProps) {
    const { lang, setLang } = useLanguage();
    const tr = lang === 'tr';

    return (
        <div data-theme="light" className="flex min-h-screen w-full bg-white p-3 text-[#09090b] sm:p-4">
            <aside className="relative hidden flex-1 overflow-hidden rounded-[40px] lg:block">
                <div className="absolute inset-0 [&>svg]:h-full [&>svg]:w-full">
                    <Landscape sky={{ from: '#7cc4ff', to: '#e2f8f3', sun: '#ffd23f', back: '#9deed8', mid: '#4fdcbe', front: '#1fc2a5' }} />
                </div>
                <div className="relative max-w-[600px] p-10 xl:p-14">
                    <h2 className="font-display text-[44px] font-medium leading-[1.08] tracking-[-0.04em] text-balance xl:text-[60px]">
                        {tr ? 'Listen seni bekliyor.' : 'Your list is waiting.'}
                    </h2>
                    <p className="mt-5 max-w-[420px] font-display text-[20px] leading-7" aria-live="polite">
                        {mascotCaption || (tr ? 'Başvurular, mülakatlar ve takip tarihleri bıraktığın yerde.' : 'Applications, interviews and follow-ups, right where you left them.')}
                    </p>
                </div>
                <div className="absolute inset-x-0 bottom-0 mx-auto aspect-[10/8] w-full max-w-[640px]" aria-hidden="true">
                    {CREW.map(m => (
                        <div key={m.id} className="absolute [&_svg]:h-auto [&_svg]:w-full" style={{ width: `${m.width}%`, left: `${m.left}%`, bottom: `${m.bottom}%` }}>
                            <MascotAvatar id={m.id} mood={mascotMood === 'coverEyes' && !COVERS_EYES.includes(m.id) ? 'idle' : mascotMood} lookAt={mascotLook} />
                        </div>
                    ))}
                </div>
            </aside>

            <div className="flex flex-1 flex-col">
                <header className="flex items-center justify-between px-2 py-2 sm:px-6">
                    <Link to="/" aria-label="NextStep"><BrandMark size={32} /></Link>
                    <div className="flex items-center gap-2">
                        <button type="button" onClick={() => setLang(tr ? 'en' : 'tr')} className="ns-btn-outline inline-flex h-10 cursor-pointer items-center gap-2 px-3.5 text-sm" aria-label={tr ? 'Switch to English' : 'Türkçe’ye geç'}>
                            <Languages className="h-4 w-4" />
                            {tr ? 'Tr' : 'En'}
                        </button>
                        <Link to="/" className="ns-btn-outline inline-flex h-10 items-center gap-2 px-3.5 text-sm" aria-label={tr ? 'Ana sayfa' : 'Home'}>
                            <ArrowLeft className="h-4 w-4" />
                            <span className="hidden sm:inline">{tr ? 'Ana sayfa' : 'Home'}</span>
                        </Link>
                    </div>
                </header>
                <main className="flex flex-1 items-center justify-center px-3 py-8 sm:px-6">
                    <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className="w-full max-w-[440px]">
                        <div className="mb-3 flex items-end gap-1 lg:hidden" aria-hidden="true">
                            {(['bot', 'beats', 'mint'] as const).map(id => <MascotAvatar key={id} id={id} size={76} mood={mascotMood === 'coverEyes' && id === 'mint' ? 'idle' : mascotMood} lookAt={mascotLook} />)}
                        </div>
                        <h1 className="ns-page-title">{title}</h1>
                        <p className="mb-8 mt-3 font-display text-[18px] leading-7 text-[#71717a]">{subtitle}</p>
                        {children}
                    </motion.div>
                </main>
            </div>
        </div>
    );
}
