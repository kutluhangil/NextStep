import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { ApplicationForm } from '../components/applications/ApplicationForm';

const AddApplication = () => {
    const { lang } = useLanguage();
    useDocumentTitle(lang === 'tr' ? 'Yeni Başvuru' : 'Add Application');
    const navigate = useNavigate();
    const addApplicationAsync = useAppStore(state => state.addApplicationAsync);

    return (
        <ApplicationForm
            mode="add"
            initialValues={{}}
            onCancel={() => navigate('/applications')}
            onSubmit={async data => {
                await addApplicationAsync(data);
                setTimeout(() => navigate('/applications'), 650);
            }}
        />
    );
};

export default AddApplication;
