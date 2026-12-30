import { useAppStore } from '../store/useAppStore';
import { sampleApplications, sampleCV } from './sampleData';

/**
 * Turns the store of this page into a sandbox: memory only, no account, no cloud.
 * The demo shares its origin with the real app, so it must never write to the
 * visitor's saved state.
 */
export function startDemoStore() {
    useAppStore.persist.setOptions({
        storage: { getItem: () => null, setItem: () => undefined, removeItem: () => undefined },
    });
    const { addApplication, updateApplication, deleteApplication } = useAppStore.getState();
    useAppStore.setState({
        isAuthenticated: true,
        firebaseUid: null,
        user: null,
        theme: 'light',
        applications: sampleApplications(),
        cvAnalysis: sampleCV(),
        addApplicationAsync: async app => addApplication(app),
        updateApplicationAsync: async (id, app) => updateApplication(id, app),
        deleteApplicationAsync: async id => deleteApplication(id),
        wipeApplications: async () => { useAppStore.setState({ applications: [], cvAnalysis: null }); },
    });
}
