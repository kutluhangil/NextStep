import { Suspense, lazy, useEffect } from 'react';
import { MemoryRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import AppLayout from '../layouts/AppLayout';
import Applications from '../pages/Applications';
import { useLanguage } from '../lib/i18n';
import { useAppStore } from '../store/useAppStore';

const Dashboard = lazy(() => import('../pages/Dashboard'));
const AddApplication = lazy(() => import('../pages/AddApplication'));
const EditApplication = lazy(() => import('../pages/EditApplication'));
const Analytics = lazy(() => import('../pages/Analytics'));
const CVPage = lazy(() => import('../pages/CV'));

function ScrollReset() {
    const { pathname } = useLocation();
    useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }); }, [pathname]);
    return null;
}

/** The real screens on sample data. Settings stays out: it acts on a real account. */
export function DemoApp() {
    const { lang } = useLanguage();
    useEffect(() => {
        useAppStore.setState({ user: { name: lang === 'tr' ? 'Misafir' : 'Guest', email: '' } });
        document.documentElement.lang = lang;
    }, [lang]);

    return (
        <MemoryRouter initialEntries={['/applications']}>
            <ScrollReset />
            <Suspense fallback={null}>
                <Routes>
                    <Route element={<AppLayout demo />}>
                        <Route path="/dashboard" element={<Dashboard />} />
                        <Route path="/applications" element={<Applications />} />
                        <Route path="/add" element={<AddApplication />} />
                        <Route path="/edit/:id" element={<EditApplication />} />
                        <Route path="/analytics" element={<Analytics />} />
                        <Route path="/cv" element={<CVPage />} />
                        <Route path="*" element={<Navigate to="/applications" replace />} />
                    </Route>
                </Routes>
            </Suspense>
        </MemoryRouter>
    );
}
