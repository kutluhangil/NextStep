import { useCopy } from '../shared/hooks';
import './style.css';

export default function WhyNextStep({ onAbout }: { onAbout: () => void }) {
    const c = useCopy();
    const label = c('Kim yapıyor?', 'Who makes it?');
    return (
        <section className="statement" aria-label={c('Neden NextStep', 'Why NextStep')}>
            <div className="statement-content">
                <p className="quote">
                    {c('Telefon çaldığında hangi ilan olduğunu, kiminle konuştuğunu ve ne yazdığını bil.', 'When the phone rings, know which listing it is, who you spoke to and what you wrote.')}
                </p>
                <p className="attribution">
                    <strong>{c('Neden NextStep?', 'Why NextStep?')}</strong><br />
                    <span>{c('İlan yayından kalksa da notların sende kalır.', 'The listing may go offline. Your notes stay.')}</span>
                </p>
                <button type="button" className="pill desktop-button" onClick={onAbout}>{label}</button>
            </div>
            <img className="mobile-photo" src="/landing/evening-1200.webp" alt="" loading="lazy" />
            <button type="button" className="pill mobile-button" onClick={onAbout}>{label}</button>
        </section>
    );
}
