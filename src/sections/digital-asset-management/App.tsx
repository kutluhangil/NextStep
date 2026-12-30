import { Link } from 'react-router-dom';
import { FileText, Layers, ListChecks, TrendingUp } from 'lucide-react';
import { useCopy } from '../shared/playback';
import { CvCollage } from './CvCollage';
import './style.css';
import './overrides.css';

export default function CvManagement() {
    const c = useCopy();
    const items = [
        { icon: Layers, name: c('Sürüm etiketi', 'Version labels'), detail: c('v1, v2, v3 ya da istediğin ad', 'v1, v2, v3 or any name you like') },
        { icon: FileText, name: c('PDF okuma', 'PDF reading'), detail: c('Metin tabanlı PDF, tarayıcında açılır', 'Text-based PDFs, opened in your browser') },
        { icon: ListChecks, name: c('Bölümler', 'Sections'), detail: c('Deneyim, eğitim, beceriler, projeler', 'Experience, education, skills, projects') },
        { icon: TrendingUp, name: c('Sürüm başarısı', 'Version results'), detail: c('Hangi CV ile kaç mülakat geldi?', 'Which CV brought in the interviews?') },
    ];
    return (
        <section className="digital-assets" aria-labelledby="cv-title">
            <div className="section-copy">
                <h2 id="cv-title">{c('CV sürüm yönetimi', 'CV version management')}</h2>
                <p className="description">{c('Her başvuruya hangi CV ile gittiğini yaz. Sonra analiz ekranında hangi sürümün mülakata taşıdığını gör.', 'Note which CV went with each application, then see in analytics which version earns interviews.')}</p>
                <Link className="learn-more" to="/register">{c('CV sürümünü ekle', 'Add your CV version')}</Link>
                <div className="file-types">
                    {items.map(({ icon: Icon, name, detail }) => (
                        <div className="file-type" key={name}>
                            <span className="file-icon"><Icon size={24} strokeWidth={1.8} /></span>
                            <div><div className="type-heading"><h3>{name}</h3></div><p>{detail}</p></div>
                        </div>
                    ))}
                </div>
            </div>
            <CvCollage />
        </section>
    );
}
