import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { PlaybackContext, useInView, useReducedMotion } from './playback';
import './demos.css';

interface StageProps {
    width: number;
    height: number;
    label?: string;
    className?: string;
    style?: CSSProperties;
    children: ReactNode;
}

/** A fixed-size artboard that scales to its container, like a Lottie canvas. */
export function Stage({ width, height, label, className = '', style, children }: StageProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);
    const inView = useInView(ref);
    const reducedMotion = useReducedMotion();
    const playing = inView && !reducedMotion;

    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const observer = new ResizeObserver(() => setScale(el.clientWidth / width));
        observer.observe(el);
        return () => observer.disconnect();
    }, [width]);

    return (
        <div
            ref={ref}
            className={`ns-stage ${className}`}
            style={{ aspectRatio: `${width}/${height}`, ...style }}
            data-paused={!playing}
            role={label ? 'img' : undefined}
            aria-label={label}
            aria-hidden={label ? undefined : true}
        >
            <div className="ns-stage-board" style={{ width, height, transform: `scale(${scale})` }}>
                <PlaybackContext.Provider value={playing}>{children}</PlaybackContext.Provider>
            </div>
        </div>
    );
}
