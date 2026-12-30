import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AtSign, KeyRound, Lightbulb, ListChecks } from 'lucide-react';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { AtsScene } from './scenes';
import './style.css';
import './overrides.css';

export default function AtsTools() {
    const c = useCopy();
    const [selected, setSelected] = useState(0);
    const tools = [
        { icon: KeyRound, title: c('Anahtar kelime', 'Keywords'), text: c('CV metninde aranan terimleri sayar. Puanın 30’u buradan gelir.', 'Counts the terms recruiters look for in your CV text. Worth 30 points.') },
        { icon: ListChecks, title: c('Bölüm kontrolü', 'Section check'), text: c('Deneyim, eğitim ve beceri başlıkları net mi, bakar. Payı 25 puan.', 'Checks that experience, education and skills have clear headings. Worth 25.') },
        { icon: AtSign, title: c('İletişim bilgisi', 'Contact details'), text: c('E-posta, telefon ve profil linki eksikse söyler. Toplam 25 puan.', 'Tells you when an email, phone or profile link is missing. 25 points in total.') },
        { icon: Lightbulb, title: c('Öneriler', 'Suggestions'), text: c('Düşük kalan her eksen için neyi düzelteceğini yazar.', 'Spells out what to fix on every axis that scores low.') },
    ];
    const card = (i: number, mobile = false) => {
        const { icon: Icon, title, text } = tools[i];
        return (
            <button key={title} className={`tool-card ${selected === i ? 'selected' : ''} ${mobile ? 'mobile-card' : ''}`} aria-pressed={selected === i} onClick={() => setSelected(i)}>
                <span className="icon-space"><Icon size={44} strokeWidth={1.7} /></span>
                <span><span className="card-title">{title}</span><span className="card-text">{text}</span></span>
            </button>
        );
    };
    return (
        <div id="ai-tools">
            <section className="ai-panel" aria-labelledby="ats-title">
                <div className="intro">
                    <h2 id="ats-title">{c('CV’nin gücünü 5 eksende gör', 'See your CV’s strength on five axes')}</h2>
                    <p>{c('PDF CV’ni bırak. Dosya tarayıcında okunur, 100 üzerinden puanın ve düzeltilecek noktalar saniyeler içinde çıkar.', 'Drop in your PDF CV. It is read in your browser, and you get a score out of 100 with fixes in seconds.')}</p>
                    <Link className="learn-more" to="/register">{c('CV’mi puanla', 'Score my CV')}</Link>
                </div>
                <div className="tool-demo">
                    <div className="mobile-tabs" role="group" aria-label={c('ATS araçları', 'ATS tools')}>
                        {tools.map(({ icon: Icon, title }, i) => (
                            <button key={title} onClick={() => setSelected(i)} className={selected === i ? 'selected' : ''} aria-pressed={selected === i}><Icon size={20} />{title}</button>
                        ))}
                    </div>
                    <div className="tool-grid">{tools.map((_, i) => card(i))}</div>
                    {card(selected, true)}
                    <Stage key={selected} className="animation" width={552} height={552} label={tools[selected].title}><AtsScene index={selected} /></Stage>
                </div>
            </section>
        </div>
    );
}
