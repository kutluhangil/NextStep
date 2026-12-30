import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../lib/i18n';

interface AuthShellProps {
    title: string;
    subtitle: string;
    children: ReactNode;
}

export function AuthShell({ title, subtitle, children }: AuthShellProps) {
    const { lang, setLang } = useLanguage();
    const tr = lang === 'tr';

    return (
        <div data-theme="light" className="flex min-h-screen w-full bg-ns-bg text-ns-ink">
            <div className="flex min-w-0 flex-1 flex-col">
                <header className="flex h-[52px] items-center justify-between px-6 text-[14px] sm:px-8">
                    <Link to="/" className="text-[19px] font-semibold leading-none tracking-[-0.045em]">NextStep</Link>
                    <button type="button" onClick={() => setLang(tr ? 'en' : 'tr')} lang={tr ? 'en' : 'tr'} className="-mr-3 min-h-9 cursor-pointer rounded-md px-3 hover:bg-ns-surface">
                        {tr ? 'English' : 'Türkçe'}
                    </button>
                </header>
                <main className="flex flex-1 items-center justify-center px-6 py-10">
                    <div className="w-full max-w-[380px]">
                        <h1 className="text-center text-[40px] font-medium leading-none tracking-[-0.03em] sm:text-[48px]">{title}</h1>
                        <p className="mx-auto mb-9 mt-4 max-w-[320px] text-center text-ns-ink/80">{subtitle}</p>
                        {children}
                    </div>
                </main>
            </div>
            <aside className="hidden w-1/2 p-8 pl-0 lg:block" aria-hidden="true">
                <div className="sticky top-8 h-[calc(100vh-4rem)] overflow-hidden rounded-2xl">
                    <img src="/landing/evening-2400.webp" alt="" className="h-full w-full object-cover object-[78%_50%]" />
                </div>
            </aside>
        </div>
    );
}
