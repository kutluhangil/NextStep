import type { Application } from '../store/useAppStore';
import { auth } from './firebase';
import { isOpen } from './followUp';

type Lang = 'tr' | 'en';
export interface MailStatus {
    /** False while the server has no mail key; the screens then hide the mail options. */
    available: boolean;
    reminders: boolean;
}

export class MailError extends Error {
    status: number;
    constructor(status: number) {
        super(`Mail API ${status}`);
        this.status = status;
    }
}

async function call(method: string, path: string, body?: object) {
    const token = await auth.currentUser?.getIdToken();
    const response = await fetch(`/api/${path}`, {
        method,
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: body && JSON.stringify(body),
    });
    if (!response.ok) throw new MailError(response.status);
    return response.json();
}

/** Only what the mails need: open applications, without notes, contacts or salaries. */
const reminderData = (applications: Application[], lang: Lang) => ({
    lang,
    items: applications.filter(isOpen).map(({ companyName, position, status, date, followUpDate, interviewDate }) =>
        ({ companyName, position, status, date, followUpDate, interviewDate })),
});

export const getMailStatus = (): Promise<MailStatus> => call('GET', 'mail');
export const turnOnReminders = (applications: Application[], lang: Lang) => call('POST', 'reminders', reminderData(applications, lang));
export const updateReminders = (applications: Application[], lang: Lang) => call('PUT', 'reminders', reminderData(applications, lang));
export const deleteReminders = () => call('DELETE', 'reminders');
export const sendFeedback = (type: string, message: string) => call('POST', 'feedback', { type, message });
