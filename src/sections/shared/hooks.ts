import { useCallback, useEffect, useState, type RefObject } from 'react';
import { useAppStore } from '../../store/useAppStore';
import { useLanguage } from '../../lib/i18n';

/** Picks the Turkish or English string for the active language. */
export function useCopy() {
    const { lang } = useLanguage();
    return useCallback((tr: string, en: string) => (lang === 'tr' ? tr : en), [lang]);
}

export function useInView(ref: RefObject<Element | null>) {
    const [inView, setInView] = useState(false);
    useEffect(() => {
        if (!ref.current) return;
        const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting));
        observer.observe(ref.current);
        return () => observer.disconnect();
    }, [ref]);
    return inView;
}

/** Signed-in visitors go straight to the screen, everyone else to sign-up. */
export function useAppLink() {
    const signedIn = useAppStore(s => s.isAuthenticated);
    return useCallback((path: string) => (signedIn ? path : '/register'), [signedIn]);
}
