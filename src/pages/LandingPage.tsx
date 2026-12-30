import { useState } from 'react';
import { AboutModal } from '../components/layout/AboutModal';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import NavigationAndHero from '../sections/navigation-and-motion-design/App';
import Showcase from '../sections/trusted-by-leading-companies/App';
import StageLibrary from '../sections/customizable-animation/App';
import Tools from '../sections/motion-creation-tools/App';
import Workspace from '../sections/a-modern-motion-workflow/App';
import CvManagement from '../sections/digital-asset-management/App';
import Metrics from '../sections/motion-runtime-performance/App';
import QuickLog from '../sections/design-and-development/App';
import AtsTools from '../sections/ai-creative-tools/App';
import Scenarios from '../sections/customer-stories-and/App';
import FinalCta from '../sections/create-collaborate-and-ship/App';
import Footer from '../sections/footer/App';
import '../sections/shared/landing.css';

export default function LandingPage() {
    useDocumentTitle('NextStep — İş Başvuru Takip & ATS Platformu');
    const [aboutOpen, setAboutOpen] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);

    return (
        <div data-theme="light" className="landing">
            <div className="navigation-and-motion-design-root"><NavigationAndHero searchOpen={searchOpen} setSearchOpen={setSearchOpen} onAbout={() => setAboutOpen(true)} /></div>
            <div className="trusted-by-leading-companies-root"><Showcase /></div>
            <div id="stages" className="customizable-animation-root"><StageLibrary onSearch={() => setSearchOpen(true)} /></div>
            <div id="tools" className="motion-creation-tools-root"><Tools /></div>
            <div id="workspace" className="a-modern-motion-workflow-root"><Workspace /></div>
            <div id="cv" className="digital-asset-management-root"><CvManagement /></div>
            <div id="metrics" className="motion-runtime-performance-root"><Metrics /></div>
            <div className="design-and-development-root"><QuickLog /></div>
            <div id="ats" className="ai-creative-tools-root"><AtsTools /></div>
            <div id="scenarios" className="customer-stories-and-root"><Scenarios /></div>
            <div className="create-collaborate-and-ship-root"><FinalCta /></div>
            <div className="footer-root"><Footer onAbout={() => setAboutOpen(true)} /></div>
            <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
        </div>
    );
}
