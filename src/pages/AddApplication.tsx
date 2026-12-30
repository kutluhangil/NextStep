import { useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { dropCapture, heldCapture, holdCapture, parseCapture } from '../lib/jobCapture';
import { ApplicationForm } from '../components/applications/ApplicationForm';

const AddApplication = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Yeni Başvuru' : 'Add Application');
    const navigate = useNavigate();
    const { hash } = useLocation();
    const applications = useAppStore(state => state.applications);
    const addApplicationAsync = useAppStore(state => state.addApplicationAsync);
    const [captured] = useState(() => parseCapture(hash) ?? heldCapture());
    const known = captured?.jobLink ? applications.find(a => a.jobLink === captured.jobLink) : undefined;

    useEffect(() => {
        // An expired session shows the sign-in page first, so the posting is kept until this page closes normally.
        holdCapture(hash);
        return () => { if (useAppStore.getState().isAuthenticated) dropCapture(); };
    }, [hash]);

    return (
        <>
            {captured && (
                <p role="status" className="mx-auto mt-6 max-w-[992px] rounded-2xl bg-ns-surface px-5 py-3.5 text-[14px] text-ns-ink max-lg:mx-4">
                    {known
                        ? lang === 'tr' ? `Bu ilan zaten listende: ${known.companyName}, ${known.position}.` : `This posting is already on your list: ${known.companyName}, ${known.position}.`
                        : lang === 'tr' ? 'İlan forma aktarıldı. Bilgileri kontrol edip kaydet.' : 'The posting is in the form. Check the details and save.'}
                </p>
            )}
            <ApplicationForm
                mode="add"
                initialValues={captured ? { city: '', country: '', workType: 'Belirtilmedi', ...captured } : {}}
                onCancel={() => navigate('/applications')}
                onSubmit={async data => {
                    await addApplicationAsync(data);
                    setTimeout(() => navigate('/applications'), 650);
                }}
            />
        </>
    );
};

export default AddApplication;
