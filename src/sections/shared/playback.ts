import { createContext, useCallback, useContext, useEffect, useState, type RefObject } from 'react';
import { useLanguage } from '../../lib/i18n';

/** False while the surrounding scene is off screen or the visitor prefers reduced motion. */
export const PlaybackContext = createContext(true);
export const usePlayback = () => useContext(PlaybackContext);

/** Picks the Turkish or English string for the active language. */
export function useCopy() {
    const { lang } = useLanguage();
    return useCallback((tr: string, en: string) => (lang === 'tr' ? tr : en), [lang]);
}
export type Copy = ReturnType<typeof useCopy>;

export function useInView(ref: RefObject<Element | null>, rootMargin = '80px') {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { rootMargin });
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref, rootMargin]);
    return inView;
}

export function useReducedMotion() {
    const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        const onChange = () => setReduced(query.matches);
        query.addEventListener('change', onChange);
        return () => query.removeEventListener('change', onChange);
    }, []);
    return reduced;
}

/** Steps 0..count-1 on an interval while the scene is playing. */
export function useCycle(count: number, ms: number) {
    const playing = usePlayback();
    const [step, setStep] = useState(0);
    useEffect(() => {
        if (!playing) return;
        const id = window.setInterval(() => setStep(s => (s + 1) % count), ms);
        return () => window.clearInterval(id);
    }, [playing, count, ms]);
    return step;
}
