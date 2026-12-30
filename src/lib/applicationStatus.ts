import { STATUSES } from '../sections/shared/statuses';

export const STATUS_BADGE: Record<string, string> = {
    'Süreçte': 'bg-sky-500/12 text-sky-600 dark:text-sky-300 border-sky-500/20',
    'Görüşme Bekleniyor': 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/20',
    'Teknik Mülakat': 'bg-violet-500/12 text-violet-700 dark:text-violet-300 border-violet-500/20',
    'İK Mülakatı': 'bg-fuchsia-500/12 text-fuchsia-700 dark:text-fuchsia-300 border-fuchsia-500/20',
    'Vaka / Ödev': 'bg-orange-500/12 text-orange-700 dark:text-orange-300 border-orange-500/20',
    'Teklif Alındı': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    'Olumlu': 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/25',
    'Reddedildi': 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/20',
    'İptal': 'bg-zinc-500/12 text-zinc-600 dark:text-zinc-400 border-zinc-500/20',
    'Yanıt Yok': 'bg-zinc-500/10 text-zinc-500 dark:text-zinc-400 border-zinc-500/20',
};

/** Statuses are stored in Turkish; this only changes what is shown. */
export function statusLabel(status: string, lang: 'tr' | 'en') {
    return lang === 'en' ? (STATUSES.find(s => s.tr === status)?.en ?? status) : status;
}
