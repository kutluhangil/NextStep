import type { Application } from '../store/useAppStore';
import { PLATFORMS } from './platforms.ts';

const KEY = 'nextstep-captured-job';
const LIMITS = { companyName: 120, position: 160, city: 80, jobText: 6000 } as const;

export type CapturedJob = Partial<Pick<Application, 'companyName' | 'position' | 'city' | 'platform' | 'jobLink' | 'workType' | 'jobText'>>;

/** The link comes from another page, so every field is checked and cut to size. */
export function parseCapture(hash: string): CapturedJob | null {
    if (!hash.startsWith('#ilan=')) return null;
    let raw: unknown;
    try {
        raw = JSON.parse(decodeURIComponent(hash.slice('#ilan='.length)));
    } catch {
        return null;
    }
    if (typeof raw !== 'object' || raw === null) return null;
    const source = raw as Record<string, unknown>;
    const job: CapturedJob = {};
    for (const [key, limit] of Object.entries(LIMITS) as [keyof typeof LIMITS, number][]) {
        const value = source[key];
        if (typeof value === 'string' && value.trim()) job[key] = value.trim().slice(0, limit);
    }
    if (typeof source.jobLink === 'string' && /^https?:\/\//i.test(source.jobLink)) job.jobLink = source.jobLink.slice(0, 1000);
    if (typeof source.platform === 'string' && PLATFORMS.includes(source.platform)) job.platform = source.platform;
    if (source.workType === 'Uzaktan') job.workType = 'Uzaktan';
    return Object.keys(job).length > 0 ? job : null;
}

/** Signing in leaves the page, so the posting waits in this tab until then. */
export function holdCapture(hash: string) {
    if (!parseCapture(hash)) return;
    try {
        sessionStorage.setItem(KEY, hash);
    } catch {
        // Storage can be blocked; the form then opens empty after signing in.
    }
}

export function heldCapture() {
    try {
        return parseCapture(sessionStorage.getItem(KEY) ?? '');
    } catch {
        return null;
    }
}

export function dropCapture() {
    try {
        sessionStorage.removeItem(KEY);
    } catch {
        // Nothing was stored.
    }
}

/** Where signing in leads: back to the posting that was being saved, or home. */
export const afterSignIn = () => (heldCapture() ? '/add' : '/dashboard');
