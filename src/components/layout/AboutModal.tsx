import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import avatar from '../Icons/spiderman.svg';
import { useLanguage } from '../../lib/i18n';
import { GITHUB_PROFILE_URL, LINKEDIN_URL, SUPPORT_EMAIL } from '../../sections/shared/links';

interface Props {
    isOpen: boolean;
    onClose: () => void;
}

const STACK = ['React + Vite', 'TypeScript', 'Firebase', 'Firestore', 'Tailwind'];

const CONTENT = {
    tr: {
        heading: 'Hakkımda',
        paragraphs: [
            'Amazon\'da 2,5+ yıl Kıdemli Satış Ortağı Destek Uzmanı olarak yüksek performanslı, yapılandırılmış bir ortamda karmaşık vakalar, politika değerlendirmeleri ve çapraz ekip iş birlikleriyle çalıştıktan sonra 2024\'te yazılım geliştirmeye bilinçli bir geçiş yaptım.',
            'Kapsamlı bir Full Stack Development programıyla HTML, CSS, JavaScript, React ve Node.js\'te güçlü teknik temeller oluştururken kişisel ve ekip projelerinde duyarlı tasarım, temiz mimari ve ölçeklenebilir çözümlere odaklanarak aktif olarak çalışıyorum.',
            'ABD dahil çeşitli ülkelerde 8+ yıllık uluslararası profesyonel deneyimle güçlü analitik düşünce, problem çözme becerileri ve disiplinli çalışma anlayışı edindim. Kullanıcı odaklı, etkili dijital ürünler üretmeye odaklanıyorum.',
        ],
        highlights: [
            { label: 'Amazon — 2,5+ Yıl', desc: 'Kıdemli Satış Ortağı Destek Uzmanı' },
            { label: '2024\'ten İtibaren', desc: 'Full Stack geliştirici' },
            { label: '8+ Yıl Uluslararası', desc: 'ABD dahil çok uluslu deneyim' },
        ],
        stackLabel: 'Teknoloji Yığını',
        contact: 'İletişim',
    },
    en: {
        heading: 'About Me',
        paragraphs: [
            'Full Stack Developer in transition with 2.5+ years of experience as a Senior Selling Partner Support Associate at Amazon, where I worked in a structured, high-performance environment handling complex cases, policy-based evaluations, and cross-functional collaboration.',
            'In 2024, I made a deliberate career shift into software development and began an intensive Full Stack Development program to build strong technical foundations in modern web technologies — HTML, CSS, JavaScript, React, and Node.js — focusing on responsive design, clean architecture, and scalable solutions.',
            'Backed by 8+ years of international professional experience, including hospitality and supervisory roles in the United States, I bring strong analytical thinking, problem-solving skills, adaptability, and a disciplined work ethic. I am focused on growing as a developer and contributing to impactful, user-centered digital products.',
        ],
        highlights: [
            { label: 'Amazon — 2.5+ Years', desc: 'Senior Selling Partner Support Associate' },
            { label: 'Since 2024', desc: 'Active Full Stack Developer' },
            { label: '8+ Years International', desc: 'Multi-national experience incl. USA' },
        ],
        stackLabel: 'Tech Stack',
        contact: 'Contact',
    },
};

export const AboutModal = ({ isOpen, onClose }: Props) => {
    const { lang } = useLanguage();
    const c = CONTENT[lang];
    const closeButton = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (!isOpen) return;
        const opener = document.activeElement as HTMLElement | null;
        const handleEsc = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', handleEsc);
        document.body.style.overflow = 'hidden';
        closeButton.current?.focus();
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
            opener?.focus();
        };
    }, [isOpen, onClose]);

    const links = [
        { href: GITHUB_PROFILE_URL, label: 'GitHub' },
        { href: LINKEDIN_URL, label: 'LinkedIn' },
        { href: `mailto:${SUPPORT_EMAIL}`, label: c.contact },
    ];

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.15 } }}
                    onClick={onClose}
                    className="fixed inset-0 z-[200] flex items-center justify-center bg-black/40 p-4"
                >
                    <motion.div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="about-title"
                        initial={{ y: 24 }}
                        animate={{ y: 0 }}
                        exit={{ y: 12, transition: { duration: 0.15 } }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                        onClick={e => e.stopPropagation()}
                        className="relative max-h-[90vh] w-full max-w-[760px] overflow-y-auto rounded-2xl bg-ns-bg p-6 text-ns-ink sm:p-10"
                    >
                        <button
                            ref={closeButton}
                            type="button"
                            onClick={onClose}
                            aria-label={lang === 'tr' ? 'Kapat' : 'Close'}
                            className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full hover:bg-ns-surface"
                        >
                            <X className="h-5 w-5" strokeWidth={1.6} />
                        </button>

                        <div className="flex items-center gap-4 pr-10">
                            <img src={avatar} alt="" className="h-16 w-16 rounded-full bg-ns-surface object-cover" />
                            <div>
                                <h2 id="about-title" className="text-[32px] font-medium leading-none tracking-[-0.03em]">{c.heading}</h2>
                                <p className="mt-2 text-[14px] text-ns-muted">Kutluhan Gül · Full Stack Developer</p>
                            </div>
                        </div>

                        <div className="mt-8 space-y-4 text-[15px] leading-relaxed">
                            {c.paragraphs.map(p => <p key={p}>{p}</p>)}
                        </div>

                        <dl className="mt-8 grid gap-3 sm:grid-cols-3">
                            {c.highlights.map(({ label, desc }) => (
                                <div key={label} className="rounded-2xl bg-ns-surface p-4 text-[14px]">
                                    <dt className="font-medium">{label}</dt>
                                    <dd className="mt-1 text-ns-muted">{desc}</dd>
                                </div>
                            ))}
                        </dl>

                        <p className="mt-6 text-[14px]"><span className="text-ns-muted">{c.stackLabel}: </span>{STACK.join(', ')}</p>

                        <div className="mt-8 flex flex-wrap gap-2">
                            {links.map(({ href, label }, i) => (
                                <a key={label} href={href} target="_blank" rel="noopener noreferrer" className={`${i === 0 ? 'ns-btn-primary' : 'ns-btn-outline'} inline-flex h-[38px] items-center px-4 text-[15px]`}>{label}</a>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
