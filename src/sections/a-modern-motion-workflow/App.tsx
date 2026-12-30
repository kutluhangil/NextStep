import { useRef, useState, type KeyboardEvent } from 'react';
import { Link } from 'react-router-dom';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { DetailArt, ExportArt, FormArt, StatusArt, WorkspaceArt } from './art';
import './style.css';
import './overrides.css';

function CardCopy({ title, text }: { title: string; text: string }) {
    return <div className="card-copy"><h3>{title}</h3><p>{text}</p></div>;
}

function RecordDetails() {
    const c = useCopy();
    const tabs = [c('Maaş', 'Salary'), c('Kişi', 'Contact'), c('Notlar', 'Notes'), c('Etiketler', 'Tags'), c('Takip', 'Follow-up')];
    const [selected, setSelected] = useState(0);
    const refs = useRef<(HTMLButtonElement | null)[]>([]);

    const onKeyDown = (e: KeyboardEvent) => {
        const next = { ArrowRight: (selected + 1) % tabs.length, ArrowLeft: (selected + tabs.length - 1) % tabs.length, Home: 0, End: tabs.length - 1 }[e.key];
        if (next === undefined) return;
        e.preventDefault();
        setSelected(next);
        refs.current[next]?.focus();
    };

    return (
        <article className="card integration">
            <CardCopy title={c('Ayrıntı kaybolmaz', 'No detail gets lost')} text={c('Maaş, İK kişisi, mülakat notu ve takip tarihi başvurunun içinde durur. Aramak için eski e-postalara dönmezsin.', 'Salary, HR contact, interview notes and the follow-up date live inside the application, not in old emails.')} />
            <div className="integration-content">
                <div role="tabpanel" id="detail-panel" aria-labelledby={`detail-tab-${selected}`}>
                    <Stage width={682} height={297} className="bottom-motion" label={tabs[selected]}><DetailArt tab={selected} /></Stage>
                </div>
                <div className="tab-footer">
                    <div className="tab-scroll">
                        <div className="tab-list" role="tablist" aria-label={c('Başvuru ayrıntıları', 'Application details')} onKeyDown={onKeyDown}>
                            {tabs.map((name, i) => (
                                <button key={name} ref={el => { refs.current[i] = el; }} id={`detail-tab-${i}`} role="tab" aria-selected={i === selected} aria-controls="detail-panel" tabIndex={i === selected ? 0 : -1} onClick={() => setSelected(i)}>{name}</button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </article>
    );
}

export default function Workspace() {
    const c = useCopy();
    return (
        <section className="workflow" aria-labelledby="workflow-title">
            <header className="intro">
                <h2 id="workflow-title">{c('Bütün iş arama sürecin tek çalışma alanında', 'Your whole job hunt in one workspace')}</h2>
                <p>{c('Dağınık tabloların, yer imlerinin ve not uygulamalarının yerine tek bir düzen.', 'One tidy place instead of scattered spreadsheets, bookmarks and notes.')}</p>
                <div className="actions">
                    <Link className="button primary" to="/register">{c('Ücretsiz başla', 'Get started for free')}</Link>
                    <a className="button secondary" href="#metrics">{c('Özellikleri gör', 'View features')}</a>
                </div>
            </header>
            <div className="cards">
                <div className="top-row">
                    <article className="card workspace">
                        <CardCopy title={c('Güne buradan başla', 'Start your day here')} text={c('Aktif süreçler, yaklaşan mülakatlar ve son hareketler panelde seni bekler.', 'Active applications, upcoming interviews and recent changes wait on your dashboard.')} />
                        <Stage width={856} height={551} label={c('NextStep paneli', 'NextStep dashboard')}><WorkspaceArt /></Stage>
                    </article>
                    <div className="side-cards">
                        <article className="card">
                            <Stage width={508} height={185} className="small-motion"><ExportArt /></Stage>
                            <CardCopy title={c('Listeni indir', 'Download your list')} text={c('Tüm başvurularını Excel ya da PDF olarak al, JSON ile yedekle ve geri yükle.', 'Take every application out as Excel or PDF, back up with JSON and restore it.')} />
                        </article>
                        <article className="card">
                            <CardCopy title={c('Aşamayı güncelle', 'Update the stage')} text={c('Tek tıkla durumu değiştir. Huni ve istatistikler aynı anda yenilenir.', 'Change the status in one click. Your funnel and stats refresh right away.')} />
                            <Stage width={508} height={185} className="small-motion"><StatusArt /></Stage>
                        </article>
                    </div>
                </div>
                <div className="bottom-row">
                    <article className="card">
                        <CardCopy title={c('Başvuruyu saniyeler içinde kaydet', 'Log an application in seconds')} text={c('Şirket ve pozisyonu yaz, gerisini sonra tamamla. İlan linki, platform ve CV sürümü de aynı formda.', 'Type the company and role, fill in the rest later. Job link, platform and CV version share the same form.')} />
                        <Stage width={682} height={297} className="bottom-motion"><FormArt /></Stage>
                    </article>
                    <RecordDetails />
                </div>
            </div>
        </section>
    );
}
