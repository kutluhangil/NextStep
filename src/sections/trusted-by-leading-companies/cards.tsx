import type { ReactNode } from 'react';
import type { Copy } from '../shared/playback';
import { Board, Insight, Offer, Remind, Score, Track } from './ShowcaseArt';

export function showcaseCards(c: Copy): { title: string; bg: string; dark?: boolean; href: string; art: ReactNode }[] {
    return [
        { title: c('Başvuru takibi', 'Application tracking'), bg: '#f9f0dc', dark: true, href: '#workspace', art: <Track /> },
        { title: c('Kanban panosu', 'Kanban board'), bg: '#0d0a18', href: '#tools', art: <Board c={c} /> },
        { title: c('ATS puanı', 'ATS score'), bg: 'linear-gradient(165deg,#22b8f0,#4b4cf5 55%,#7a1cf0)', href: '#ats', art: <Score /> },
        { title: c('Takip hatırlatma', 'Follow-up reminders'), bg: 'linear-gradient(170deg,#0aa596,#046a66)', href: '#tools', art: <Remind c={c} /> },
        { title: c('Dönüşüm analizi', 'Conversion insights'), bg: '#ff8a4c', dark: true, href: '#metrics', art: <Insight /> },
        { title: c('Teklifler', 'Offers'), bg: '#ff6bd6', dark: true, href: '#stages', art: <Offer c={c} /> },
    ];
}
