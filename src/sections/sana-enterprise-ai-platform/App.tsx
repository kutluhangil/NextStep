import { useEffect, useRef, useState } from 'react';
import { FileUp, Gauge, GitCompareArrows, ListChecks } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppLink, useCopy } from '../shared/hooks';
import './style.css';

export default function CvScore() {
    const c = useCopy();
    const appLink = useAppLink();
    const card = useRef<HTMLElement>(null);
    const [expanded, setExpanded] = useState(false);

    // The card grows to the full width while it holds the middle of the screen.
    useEffect(() => {
        const update = () => {
            const box = card.current?.getBoundingClientRect();
            if (box) setExpanded(box.top < innerHeight * 0.6 && box.bottom > innerHeight * 0.4);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);
        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    const features = [
        { icon: FileUp, title: c('Yükle', 'Upload'), text: c('PDF tarayıcında okunur, sunucuya gitmez', 'The PDF is read in your browser, never uploaded') },
        { icon: Gauge, title: c('Puanla', 'Score'), text: c('Beş başlıkta, 100 üzerinden', 'Five checks, out of 100') },
        { icon: ListChecks, title: c('Düzelt', 'Fix'), text: c('Eksik kalan yerleri madde madde gör', 'See what is missing, point by point') },
        { icon: GitCompareArrows, title: c('Karşılaştır', 'Compare'), text: c('Hangi CV sürümü görüşme getirdi?', 'Which CV version got interviews?') },
    ];

    return (
        <section ref={card} id="cv" className={`cv-card ${expanded ? 'active' : ''}`} aria-labelledby="cv-title">
            <div className="card-content">
                <h2 id="cv-title">{c('CV ve ATS puanı', 'CV and ATS score')}</h2>
                <p>{c('Başvuru sistemlerinin CV’nde aradığı bölümleri, anahtar kelimeleri ve iletişim bilgilerini göndermeden önce kontrol et.', 'Check the sections, keywords and contact details that applicant systems look for, before you hit send.')}</p>
                <Link className="explore" to={appLink('/cv')}>{c('CV’ni puanla', 'Score your CV')}</Link>
            </div>
            <div className="features">
                {features.map(({ icon: Icon, title, text }) => (
                    <div className="feature" key={title}>
                        <Icon width={20} height={20} strokeWidth={1.7} aria-hidden="true" />
                        <strong>{title}</strong><span>{text}</span>
                    </div>
                ))}
            </div>
            <picture>
                <source media="(max-width: 950px)" srcSet="/landing/cv-1200.webp" />
                <img className="cv-photo" src="/landing/cv-2600.webp" width="4400" height="3047" loading="lazy" alt={c('Masada çalışan birinin dizüstü bilgisayarında NextStep CV puanı', 'The NextStep CV score on a laptop at someone’s desk')} />
            </picture>
        </section>
    );
}
