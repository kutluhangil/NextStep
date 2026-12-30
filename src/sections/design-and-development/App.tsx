import type { CSSProperties, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Bookmark, Briefcase, CalendarDays, FileSpreadsheet, FileText, Globe, Mail, MapPin, Phone, Star, Tag, Wallet } from 'lucide-react';
import type { MascotId } from '../../components/mascots';
import { MascotAvatar } from '../../components/mascots';
import { useCopy } from '../shared/playback';
import './style.css';
import './overrides.css';

const tile = (Icon: typeof Bell, bg: string, color = '#fff') => (
    <span className="app-tile" style={{ background: bg }}><Icon color={color} /></span>
);
const face = (id: MascotId) => <MascotAvatar id={id} paused />;

// [art, top %, left %, width, mobile width] — positions follow the captured layout.
const ITEMS: [ReactNode, number, number, number, number][] = [
    [<Mail color="#fb2c36" />, 5, 2, 34, 18],
    [<Globe color="#3a86ff" />, 2, 12, 36, 18],
    [<Star color="#ffbf00" fill="#ffbf00" />, 1, 22, 40, 20],
    [face('mint'), 5, 40, 84, 42],
    [<CalendarDays color="#ff7a2f" />, 1, 63, 34, 18],
    [tile(FileText, '#09090b'), 15, 82, 44, 22],
    [<Tag color="#9b6bff" fill="#d9c8ff" />, 0, 90, 32, 16],
    [<Phone color="#009f93" />, 50, 5, 35, 18],
    [tile(Briefcase, '#ff7a2f'), 45, 19, 60, 30],
    [tile(FileSpreadsheet, '#0b7a43'), 50, 76, 64, 32],
    [<Bookmark color="#2d7ff9" fill="#2d7ff9" />, 25, 15, 38, 20],
    [<Wallet color="#09090b" />, 75, 93, 34, 17],
    [face('tri'), 78, 9, 54, 27],
    [face('bot'), 26, 95, 56, 28],
    [<Bell color="#f4b400" fill="#f4b400" />, 35, 85, 38, 19],
    [<MapPin color="#fb2c36" fill="#ffc9cd" />, 19, 69, 40, 20],
];

export default function QuickLog() {
    const c = useCopy();
    return (
        <section className="integrations" aria-labelledby="integrations-title">
            <div className="integration-content">
                <div className="logo-field" aria-hidden="true">
                    {ITEMS.map(([art, top, left, width, mobile], i) => (
                        <div className="logo-position" key={i} style={{ top: `${top}%`, left: `${left}%`, '--logo-width': `${width}px`, '--mobile-width': `${mobile}px` } as CSSProperties}>
                            <span className="floating" style={{ animationDelay: `${i * 0.2}s` }}>{art}</span>
                        </div>
                    ))}
                </div>
                <h2 id="integrations-title">{c('Başvurunu birkaç tıkla kaydet', 'Log your application in just a few clicks')}</h2>
                <p>{c('LinkedIn, Kariyer.net ya da şirketin kendi sitesi: nereden başvurduğun fark etmez.', 'LinkedIn, a job board or the company site: it does not matter where you applied.')}</p>
                <Link className="integration-link" to="/register">{c('İlk başvurunu ekle', 'Add your first application')}</Link>
            </div>
        </section>
    );
}
