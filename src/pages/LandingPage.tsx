import { useState } from 'react';
import { AboutModal } from '../components/layout/AboutModal';
import { HeroSection } from '../components/landing/HeroSection';
import { PlatformsShowcaseSection } from '../components/landing/PlatformsShowcaseSection';
import { StatusGallerySection } from '../components/landing/StatusGallerySection';
import { WorkflowShowcaseDarkSection } from '../components/landing/WorkflowShowcaseDarkSection';
import { BentoFeaturesSection } from '../components/landing/BentoFeaturesSection';
import { CvManagementSection } from '../components/landing/CvManagementSection';
import { MetricsDarkSection } from '../components/landing/MetricsDarkSection';
import { IntegrationsCloudSection } from '../components/landing/IntegrationsCloudSection';
import { AtsEngineYellowSection } from '../components/landing/AtsEngineYellowSection';
import { ScenariosWallSection } from '../components/landing/ScenariosWallSection';
import { FinalCtaSection } from '../components/landing/FinalCtaSection';
import { LandingFooter } from '../components/landing/LandingFooter';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export default function LandingPage() {
    useDocumentTitle('NextStep — İş Başvuru Takip & ATS Platformu');
    const [aboutOpen, setAboutOpen] = useState(false);

    return (
        <div className="min-h-screen w-full bg-white text-[#09090b] selection:bg-[#009f93] selection:text-white">
            <HeroSection onAboutClick={() => setAboutOpen(true)} />
            <PlatformsShowcaseSection />
            <StatusGallerySection />
            <WorkflowShowcaseDarkSection />
            <BentoFeaturesSection />
            <CvManagementSection />
            <MetricsDarkSection />
            <IntegrationsCloudSection />
            <AtsEngineYellowSection />
            <ScenariosWallSection />
            <FinalCtaSection />
            <LandingFooter onAboutClick={() => setAboutOpen(true)} />
            <AboutModal isOpen={aboutOpen} onClose={() => setAboutOpen(false)} />
        </div>
    );
}
