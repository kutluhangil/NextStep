import { STATUSES } from './statuses';

const ACTIVE = 'bg-[#0055ff]/10 text-[#0047d6] dark:text-[#8fb4ff] border-transparent';
const MEETING = 'bg-[#ff6400]/10 text-[#b84700] dark:text-[#ffa870] border-transparent';
const WON = 'bg-[#1a9c5b]/12 text-[#13713f] dark:text-[#6fdba3] border-transparent';
const CLOSED = 'bg-ns-surface-2 text-ns-muted border-transparent';

export const STATUS_BADGE: Record<string, string> = {
    'Süreçte': ACTIVE,
    'Vaka / Ödev': ACTIVE,
    'Görüşme Bekleniyor': MEETING,
    'Teknik Mülakat': MEETING,
    'İK Mülakatı': MEETING,
    'Teklif Alındı': WON,
    'Olumlu': WON,
    'Reddedildi': 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-transparent',
    'İptal': CLOSED,
    'Yanıt Yok': CLOSED,
};

/** Statuses are stored in Turkish; this only changes what is shown. */
export function statusLabel(status: string, lang: 'tr' | 'en') {
    return lang === 'en' ? (STATUSES.find(s => s.tr === status)?.en ?? status) : status;
}
