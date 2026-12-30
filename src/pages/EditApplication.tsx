import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { ApplicationForm } from '../components/applications/ApplicationForm';
import { DuoMascot } from '../components/mascots';

const EditApplication = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Başvuru Düzenle' : 'Edit Application');
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const updateApplicationAsync = useAppStore(state => state.updateApplicationAsync);
    const application = useAppStore(state => state.applications.find(a => a.id === id));

    if (!application || !id) {
        return (
            <div className="mx-auto max-w-[520px] px-5 py-24 text-center flex flex-col items-center">
                <DuoMascot size={104} mood="confused" />
                <h1 className="mt-4 font-display font-medium text-2xl">
                    {lang === 'tr' ? 'Başvuru bulunamadı' : 'Application not found'}
                </h1>
                <p className="mt-2 text-sm text-zinc-500">
                    {lang === 'tr'
                        ? 'Bu kayıt silinmiş veya bağlantı geçersiz olabilir.'
                        : 'This record may have been removed or the link is invalid.'}
                </p>
                <button
                    type="button"
                    onClick={() => navigate('/applications')}
                    className="mt-6 ns-btn-teal px-6 py-2.5 text-sm cursor-pointer"
                >
                    {lang === 'tr' ? 'Başvurulara Dön' : 'Back to Applications'}
                </button>
            </div>
        );
    }

    return (
        <ApplicationForm
            key={application.id}
            mode="edit"
            initialValues={application}
            onCancel={() => navigate('/applications')}
            onSubmit={async data => {
                await updateApplicationAsync(id, data);
                setTimeout(() => navigate('/applications'), 650);
            }}
        />
    );
};

export default EditApplication;
