import { CalendarPlus, Download } from 'lucide-react';
import type { Application } from '../../store/useAppStore';
import { downloadInterview, googleCalendarUrl } from '../../lib/calendar';
import { useLanguage } from '../../lib/i18n';

const button = 'ns-btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] cursor-pointer';

export function CalendarLinks({ app }: { app: Application }) {
    const { lang } = useLanguage();
    return (
        <div className="flex flex-wrap gap-2">
            <a href={googleCalendarUrl(app, lang)} target="_blank" rel="noopener noreferrer" className={button}>
                <CalendarPlus className="w-3.5 h-3.5" />
                {lang === 'tr' ? 'Google Takvim’e ekle' : 'Add to Google Calendar'}
            </a>
            <button type="button" onClick={() => downloadInterview(app, lang)} className={button}>
                <Download className="w-3.5 h-3.5" />
                Apple / Outlook (.ics)
            </button>
        </div>
    );
}
