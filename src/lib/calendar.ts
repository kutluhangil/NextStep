import type { Application } from '../store/useAppStore';
import { addDays } from './followUp.ts';

type Interview = Pick<Application, 'companyName' | 'position' | 'interviewDate'> & Partial<Pick<Application, 'id' | 'interviewTime' | 'jobLink'>>;

const HOUR = 36e5;
const compact = (value: string) => value.replace(/[-:]/g, '');
const utc = (date: Date) => `${compact(date.toISOString().slice(0, 19))}Z`;

function span(app: Interview): [start: string, end: string] {
    if (!app.interviewTime) return [compact(app.interviewDate), compact(addDays(app.interviewDate, 1))];
    const start = new Date(`${app.interviewDate}T${app.interviewTime}`);
    return [utc(start), utc(new Date(start.getTime() + HOUR))];
}

const title = (app: Interview, lang: 'tr' | 'en') => `${lang === 'tr' ? 'Mülakat' : 'Interview'}: ${app.companyName}, ${app.position}`;
const escapeText = (text: string) => text.replace(/[\\;,]/g, '\\$&').replace(/\r?\n/g, '\\n');

/** Calendar files allow 75 bytes a line; longer ones continue after a space. */
function foldLine(line: string) {
    const parts = [''];
    let size = 0;
    for (const char of line) {
        const bytes = new TextEncoder().encode(char).length;
        if (size + bytes > 74) {
            parts.push('');
            size = 0;
        }
        parts[parts.length - 1] += char;
        size += bytes;
    }
    return parts.join('\r\n ');
}

export function interviewIcs(app: Interview, lang: 'tr' | 'en', now = new Date()) {
    const [start, end] = span(app);
    const kind = app.interviewTime ? '' : ';VALUE=DATE';
    return [
        'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//NextStep//Interviews//TR', 'BEGIN:VEVENT',
        `UID:${app.id ?? compact(app.interviewDate)}@nextstep.kutluhangil.dev`,
        `DTSTAMP:${utc(now)}`,
        `DTSTART${kind}:${start}`,
        `DTEND${kind}:${end}`,
        `SUMMARY:${escapeText(title(app, lang))}`,
        ...(app.jobLink ? [`DESCRIPTION:${escapeText(app.jobLink)}`] : []),
        'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${escapeText(title(app, lang))}`, 'TRIGGER:-P1D', 'END:VALARM',
        'END:VEVENT', 'END:VCALENDAR', '',
    ].map(foldLine).join('\r\n');
}

export function googleCalendarUrl(app: Interview, lang: 'tr' | 'en') {
    const query = new URLSearchParams({ action: 'TEMPLATE', text: title(app, lang), dates: span(app).join('/') });
    if (app.jobLink) query.set('details', app.jobLink);
    return `https://calendar.google.com/calendar/render?${query}`;
}

export function downloadInterview(app: Interview, lang: 'tr' | 'en') {
    const url = URL.createObjectURL(new Blob([interviewIcs(app, lang)], { type: 'text/calendar' }));
    const link = document.createElement('a');
    link.href = url;
    link.download = `mulakat-${app.interviewDate}.ics`;
    link.click();
    URL.revokeObjectURL(url);
}
