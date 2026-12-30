import { useState } from 'react';
import { AboutModal } from '../components/layout/AboutModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useCopy } from '../sections/shared/hooks';
import HeroAndNavigation from '../sections/hero-and-navigation/App';
import CustomerLogos from '../sections/customer-logos/App';
import ApplicationTracking from '../sections/sana-learn/App';
import WhyNextStep from '../sections/spotify-testimonial/App';
import CvScore from '../sections/sana-enterprise-ai-platform/App';
import StartToday from '../sections/sana-ai-summit/App';
import Footer from '../sections/footer/App';
import '../sections/landing.css';

export default function LandingPage() {
    const c = useCopy();
    useDocumentTitle(c('İş başvuru takibi', 'Job application tracker'));
    const [aboutOpen, setAboutOpen] = useState(false);
    const openAbout = () => setAboutOpen(true);

    return (
        <div data-theme="light">
            <div className="landing">
                <div className="hero-and-navigation-root"><HeroAndNavigation onAbout={openAbout} /></div>
                <div className="customer-logos-root"><CustomerLogos /></div>
                <div className="sana-learn-root"><ApplicationTracking /></div>
                <div className="spotify-testimonial-root"><WhyNextStep onAbout={openAbout} /></div>
                <div className="sana-enterprise-ai-platform-root"><CvScore /></div>
                <div className="sana-ai-summit-root"><StartToday /></div>
                <div className="footer-root"><Footer onAbout={openAbout} /></div>
            </div>
            <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
        </div>
    );
}
