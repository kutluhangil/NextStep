import type { ReactNode } from 'react';

export function CodePanel({ tabs, className, children }: { tabs?: string[]; className: string; children: ReactNode }) {
    return (
        <div className={`code-panel ${className}`}>
            {tabs && <div className="code-tabs">{tabs.map((t, i) => <span key={t} className={i ? '' : 'active'}>{t}</span>)}</div>}
            <pre>{children}</pre>
        </div>
    );
}
