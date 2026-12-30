import { useCallback } from 'react';
import { Bookmark, Download } from 'lucide-react';
import captureSource from '../../../extension/capture.js?raw';
import { useLanguage } from '../../lib/i18n';

const BOOKMARK = `javascript:${encodeURIComponent(`void open(${captureSource.trim().replace(/;$/, '')})`)}`;

export function SaveFromListing() {
    const { lang } = useLanguage();
    const c = (tr: string, en: string) => (lang === 'tr' ? tr : en);
    // React refuses javascript: links, and this one is meant to be dragged to the bookmarks bar.
    const asBookmark = useCallback((link: HTMLAnchorElement | null) => link?.setAttribute('href', BOOKMARK), []);

    return (
        <section className="rounded-2xl p-6 space-y-4 bg-ns-surface text-ns-ink">
            <div className="flex items-center gap-2">
                <Bookmark className="w-4 h-4" />
                <h2 className="font-medium text-[20px] tracking-[-0.015em]">{c('İlandan tek tıkla kaydet', 'Save a job posting in one click')}</h2>
            </div>
            <p className="text-[14px] text-ns-muted">
                {c(
                    'LinkedIn, Kariyer.net, Eleman.net veya bir şirket sitesinde ilan açıkken tıkla. Şirket, pozisyon, bağlantı ve ilan metni dolu bir form açılır; kontrol edip kaydedersin.',
                    'Click it while a posting is open on LinkedIn, Kariyer.net, Eleman.net or a company site. A form opens with the company, position, link and posting text filled in for you to check and save.',
                )}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-ns-bg p-4">
                    <h3 className="text-sm font-medium">{c('Yer imi: en kolayı', 'Bookmark: the easy way')}</h3>
                    <p className="mt-1 mb-3 text-[13px] text-ns-muted">{c('Bu düğmeyi yer imleri çubuğuna sürükle. Çubuk gizliyse ⌘⇧B ya da Ctrl+Shift+B ile aç.', 'Drag this button to your bookmarks bar. If the bar is hidden, press ⌘⇧B or Ctrl+Shift+B.')}</p>
                    <a ref={asBookmark} onClick={e => e.preventDefault()} className="ns-btn-primary inline-flex cursor-grab items-center gap-2 px-4 py-2 text-[13px]">
                        <Bookmark className="w-3.5 h-3.5" />
                        {c('NextStep’e kaydet', 'Save to NextStep')}
                    </a>
                </div>
                <div className="rounded-xl bg-ns-bg p-4">
                    <h3 className="text-sm font-medium">{c('Chrome eklentisi', 'Chrome extension')}</h3>
                    <p className="mt-1 mb-3 text-[13px] text-ns-muted">{c('İndirip zip’i aç. chrome://extensions sayfasında Geliştirici modu’nu aç, “Paketlenmemiş öğe yükle” ile klasörü seç.', 'Download and unzip. On chrome://extensions turn on Developer mode, then choose the folder with “Load unpacked”.')}</p>
                    <a href="/nextstep-eklenti.zip" download className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2 text-[13px]">
                        <Download className="w-3.5 h-3.5" />
                        {c('Eklentiyi indir', 'Download the extension')}
                    </a>
                </div>
            </div>
        </section>
    );
}
