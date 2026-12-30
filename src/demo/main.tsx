import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '../index.css';
import { LanguageProvider } from '../lib/i18n';
import { DemoApp } from './DemoApp';
import { startDemoStore } from './store';

startDemoStore();

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <LanguageProvider>
            <DemoApp />
        </LanguageProvider>
    </StrictMode>,
);
