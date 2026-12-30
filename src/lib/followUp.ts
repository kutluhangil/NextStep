import { localDay } from './dates.ts';

interface Dated {
    status: string;
    date: string;
    followUpDate: string;
    interviewDate: string;
}

export const FOLLOW_UP_DAYS = 7;
export const NO_REPLY_DAYS = 21;
const CLOSED = ['Olumlu', 'Reddedildi', 'İptal', 'Yanıt Yok'];

export function addDays(day: string, days: number) {
    const [year, month, date] = day.split('-').map(Number);
    return localDay(new Date(year, month - 1, date + days));
}

export const isOpen = (app: Pick<Dated, 'status'>) => !CLOSED.includes(app.status);

/** Sent three weeks ago, still at the first stage, and nothing planned. */
export function looksUnanswered(app: Dated, today = localDay()) {
    return app.status === 'Süreçte' && Boolean(app.date) && addDays(app.date, NO_REPLY_DAYS) <= today
        && !(app.followUpDate >= today) && !(app.interviewDate >= today);
}

/** The chosen follow-up day, or a week after applying when none was chosen. */
export function followUpOn(app: Dated, today = localDay()) {
    if (!isOpen(app) || looksUnanswered(app, today)) return '';
    if (app.followUpDate) return app.followUpDate;
    return app.status === 'Süreçte' && app.date ? addDays(app.date, FOLLOW_UP_DAYS) : '';
}

export function isFollowUpDue(app: Dated, today = localDay()) {
    const day = followUpOn(app, today);
    return Boolean(day) && day <= today;
}

/** The nearest interview or follow-up from today on. */
export function nextDate(app: Dated, today = localDay()) {
    if (!isOpen(app)) return '';
    return [app.interviewDate, followUpOn(app, today)].filter(day => day && day >= today).sort()[0] ?? '';
}
