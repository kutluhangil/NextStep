import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Sun,
    Moon,
    Monitor,
    Bell,
    Shield,
    Database,
    MessageSquare,
    Trash2,
    Sparkles,
    Download,
    Upload,
    KeyRound,
    LogOut,
    CheckCircle2,
} from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useAppStore, type Application, type Theme } from '../store/useAppStore';
import { useLanguage, type Lang } from '../lib/i18n';
import { logoutUser, resetPassword } from '../lib/authService';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { localDay } from '../lib/dates';
import { safeStorage } from '../lib/safeStorage';

const Settings = () => {
    const { t, lang, setLang } = useLanguage();
    useDocumentTitle(t('settings.title'));

    const user = useAppStore(s => s.user);
    const logout = useAppStore(s => s.logout);
    const applications = useAppStore(s => s.applications);
    const theme = useAppStore(s => s.theme);
    const setTheme = useAppStore(s => s.setTheme);
    const notifications = useAppStore(s => s.notifications);
    const setNotifications = useAppStore(s => s.setNotifications);
    const wipeApplications = useAppStore(s => s.wipeApplications);
    const addApplicationAsync = useAppStore(s => s.addApplicationAsync);

    const navigate = useNavigate();

    const [toastMsg, setToastMsg] = useState<string | null>(null);
    const [sendingReset, setSendingReset] = useState(false);
    const [importing, setImporting] = useState(false);
    const [showConfirmWipe, setShowConfirmWipe] = useState(false);
    const [wiping, setWiping] = useState(false);
    const [fbType, setFbType] = useState('Bug / Hata');
    const [fbMessage, setFbMessage] = useState('');
    const [fbSending, setFbSending] = useState(false);
    const [fbSent, setFbSent] = useState(false);
    const importRef = useRef<HTMLInputElement>(null);

    const notify = (msg: string) => {
        setToastMsg(msg);
        window.setTimeout(() => setToastMsg(null), 2600);
    };

    const handleLogout = async () => {
        await logoutUser();
        logout();
        navigate('/', { replace: true });
    };

    const handleSendPasswordReset = async () => {
        if (!user?.email || sendingReset) return;
        setSendingReset(true);
        try {
            await resetPassword(user.email, lang);
            notify(
                lang === 'tr'
                    ? `${user.email} adresine bağlantı gönderildi. Gelmezse gereksiz klasörüne bak.`
                    : `Password reset email sent to ${user.email}. Check your junk folder if it does not arrive.`
            );
        } catch {
            notify(
                lang === 'tr'
                    ? 'Bağlantı gönderilemedi. Google ile giriş yaptıysan şifreni Google hesabından yönetebilirsin.'
                    : 'Could not send reset email. If you use Google sign-in, manage your password in Google.'
            );
        } finally {
            setSendingReset(false);
        }
    };

    const handleRequestNotification = async () => {
        if (typeof Notification === 'undefined') {
            notify(t('settings.notifUnsupported'));
            return;
        }
        const perm = await Notification.requestPermission();
        if (perm === 'granted') {
            setNotifications({ reminderInactive: true });
            notify(t('settings.notifGranted'));
        } else {
            notify(t('settings.notifDenied'));
        }
    };

    const handleExportJSON = () => {
        const payload = {
            exportedAt: new Date().toISOString(),
            user: user?.email,
            applications,
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `nextstep-backup-${localDay()}.json`;
        a.click();
        URL.revokeObjectURL(url);
        notify(`${applications.length} ${t('settings.exportedCount')}`);
    };

    const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;
        setImporting(true);
        try {
            const parsed = JSON.parse(await file.text());
            const apps: Partial<Application>[] = Array.isArray(parsed)
                ? parsed
                : Array.isArray(parsed.applications)
                  ? parsed.applications
                  : [];
            if (apps.length === 0) {
                notify(t('settings.noValidApps'));
                return;
            }
            const keyOf = (a: Partial<Application>) => [a.companyName, a.position, a.date].join('\n');
            const known = new Set(applications.map(keyOf));
            let count = 0;
            for (const app of apps) {
                const { id: _id, no: _no, createdAt: _ca, userId: _uid, ...rest } = app as Application & { userId?: string };
                if (rest.companyName && rest.position && !known.has(keyOf(rest))) {
                    known.add(keyOf(rest));
                    await addApplicationAsync(rest as Omit<Application, 'id' | 'no' | 'createdAt'>);
                    count += 1;
                }
            }
            notify(count > 0 ? `${count} ${t('settings.importedCount')}` : t('settings.nothingNew'));
        } catch {
            notify(t('settings.jsonError'));
        } finally {
            setImporting(false);
            e.target.value = '';
        }
    };

    const openFeedbackMail = () => {
        const subject = encodeURIComponent(`NextStep: ${fbType}`);
        window.location.href = `mailto:destek@kutluhangil.dev?subject=${subject}&body=${encodeURIComponent(fbMessage)}`;
        notify(t('settings.fbMailApp'));
    };

    const handleFeedback = async () => {
        if (!fbMessage.trim() || fbSending) return;
        setFbSending(true);
        try {
            const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string;
            const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string;
            const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string;
            if (serviceId && templateId && publicKey) {
                await emailjs.send(
                    serviceId,
                    templateId,
                    {
                        feedback_type: fbType,
                        feedback_message: fbMessage,
                        user_email: user?.email ?? 'anonymous',
                        to_email: 'destek@kutluhangil.dev',
                    },
                    publicKey
                );
            } else {
                openFeedbackMail();
                return;
            }
            setFbSent(true);
            setFbMessage('');
            window.setTimeout(() => setFbSent(false), 3500);
        } catch {
            openFeedbackMail();
        } finally {
            setFbSending(false);
        }
    };

    const handleWipe = async () => {
        if (wiping) return;
        setWiping(true);
        try {
            await wipeApplications();
            safeStorage.remove('nextstep-storage');
            safeStorage.remove('nextstep-remembered-email');
            window.location.href = '/';
        } catch {
            notify(lang === 'tr' ? 'Silme sırasında hata oluştu.' : 'Error deleting data.');
            setWiping(false);
            setShowConfirmWipe(false);
        }
    };

    const card = 'bg-ns-surface border-transparent text-ns-ink';
    const muted = 'text-ns-muted';
    const borderCls = 'border-ns-border';
    const notifPerm = typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
    const initials = user?.name?.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase() || 'NS';

    const themeChoices: { value: Theme; label: string; icon: typeof Sun }[] = [
        { value: 'light', label: t('settings.themeLight'), icon: Sun },
        { value: 'dark', label: t('settings.themeDark'), icon: Moon },
        { value: 'system', label: t('settings.themeSystem'), icon: Monitor },
    ];

    return (
        <div className="mx-auto max-w-[860px] px-4 sm:px-6 pt-7 pb-12 space-y-5">
            {/* Toast */}
            <AnimatePresence>
                {toastMsg && (
                    <motion.div
                        initial={{ opacity: 0, y: -12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        className="fixed top-20 left-1/2 -translate-x-1/2 z-50 rounded-full bg-ns-ink text-ns-bg border border-ns-ink px-5 py-2.5 text-[13px] font-medium shadow-2xl flex items-center gap-2"
                    >
                        <CheckCircle2 className="w-4 h-4" />
                        {toastMsg}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Header */}
            <div className="flex items-center justify-between gap-4">
                <div>
                    <p className={`text-[15px] ${muted}`}>
                        {t('settings.personalization')}
                    </p>
                    <h1 className="mt-1 ns-page-title">
                        {t('settings.title')}
                    </h1>
                    <p className={`text-sm ${muted}`}>{t('settings.manage')}</p>
                </div>
            </div>

            {/* 1. Profile */}
            <div className={`rounded-2xl border p-6 ${card}`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-ns-ink text-ns-bg font-medium text-xl flex items-center justify-center shrink-0">
                            {initials}
                        </div>
                        <div>
                            <div className="font-medium text-lg">{user?.name || 'NextStep'}</div>
                            <div className={`text-sm ${muted}`}>{user?.email}</div>
                        </div>
                    </div>
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2 text-[13px] self-start sm:self-auto cursor-pointer"
                    >
                        <LogOut className="w-3.5 h-3.5" />
                        {t('settings.signOut')}
                    </button>
                </div>
            </div>

            {/* 2. Appearance & Language */}
            <div className={`rounded-2xl border p-6 space-y-5 ${card}`}>
                <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-ns-ink" />
                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('settings.appearanceTitle')}</h2>
                </div>

                {/* Theme */}
                <div className={`flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b ${borderCls}`}>
                    <div>
                        <div className="font-medium text-sm">{t('settings.themeRow')}</div>
                        <div className={`text-[13px] ${muted}`}>{t('settings.themeDesc')}</div>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                        {themeChoices.map(opt => {
                            const Icon = opt.icon;
                            const active = theme === opt.value;
                            return (
                                <button
                                    type="button"
                                    key={opt.value}
                                    onClick={() => { setTheme(opt.value); notify(t('settings.themeUpdated')); }}
                                    className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                                        active
                                            ? 'bg-ns-ink text-ns-bg border-ns-ink'
                                            : 'bg-ns-bg border-ns-border text-ns-ink'
                                    }`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    {opt.label}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {/* Language */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="font-medium text-sm">{t('settings.langTitle')}</div>
                        <div className={`text-[13px] ${muted}`}>{t('settings.langDesc')}</div>
                    </div>
                    <div className="flex gap-1.5">
                        {(['tr', 'en'] as Lang[]).map(code => (
                            <button
                                type="button"
                                key={code}
                                onClick={() => { setLang(code); notify(t('settings.langChanged')); }}
                                className={`rounded-xl px-4 py-2 text-[13px] font-medium border transition-colors cursor-pointer ${
                                    lang === code
                                        ? 'bg-ns-ink text-ns-bg border-ns-ink'
                                        : 'bg-ns-bg border-ns-border text-ns-ink'
                                }`}
                            >
                                {code === 'tr' ? 'Türkçe' : 'English'}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. Notifications (Honest, Real Browser Follow-up Alerts) */}
            <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
                <div className="flex items-center gap-2">
                    <Bell className="w-4 h-4 text-ns-ink" />
                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('settings.notifTitle')}</h2>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="font-medium text-sm">{t('settings.browserNotif')}</div>
                        <div className={`text-[13px] ${muted}`}>{t('settings.browserNotifDesc')}</div>
                    </div>
                    <div className="flex items-center gap-2">
                        {notifPerm === 'granted' ? (
                            <button
                                type="button"
                                onClick={() => {
                                    setNotifications({ reminderInactive: !notifications.reminderInactive });
                                    notify(t('settings.prefUpdated'));
                                }}
                                className={`rounded-xl px-4 py-2 text-[13px] font-medium border cursor-pointer ${
                                    notifications.reminderInactive
                                        ? 'bg-ns-ink text-ns-bg border-ns-ink'
                                        : 'bg-ns-bg border-ns-border text-ns-ink'
                                }`}
                            >
                                {notifications.reminderInactive
                                    ? lang === 'tr'
                                        ? 'Aktif ✓'
                                        : 'Active ✓'
                                    : lang === 'tr'
                                      ? 'Kapalı'
                                      : 'Paused'}
                            </button>
                        ) : (
                            <button
                                type="button"
                                onClick={() => void handleRequestNotification()}
                                className="ns-btn-primary px-4 py-2 text-[13px] cursor-pointer"
                            >
                                {t('settings.allowNotif')}
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* 4. Security (Real Firebase Password Reset) */}
            <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
                <div className="flex items-center gap-2">
                    <Shield className="w-4 h-4 text-ns-ink" />
                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('settings.securityTitle')}</h2>
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                        <div className="font-medium text-sm">{t('settings.changePassword')}</div>
                        <div className={`text-[13px] ${muted}`}>
                            {lang === 'tr'
                                ? 'Firebase üzerinden e-posta adresine güvenli şifre yenileme bağlantısı gönderir.'
                                : 'Sends a secure Firebase password reset link to your email.'}
                        </div>
                    </div>
                    <button
                        type="button"
                        disabled={sendingReset || !user?.email}
                        onClick={() => void handleSendPasswordReset()}
                        className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2 text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                        <KeyRound className="w-3.5 h-3.5" />
                        {sendingReset
                            ? lang === 'tr'
                                ? 'Gönderiliyor...'
                                : 'Sending...'
                            : lang === 'tr'
                              ? 'Yenileme Bağlantısı Gönder'
                              : 'Send Reset Email'}
                    </button>
                </div>
            </div>

            {/* 5. Data Management */}
            <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Database className="w-4 h-4 text-ns-ink" />
                        <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('settings.dataTitle')}</h2>
                    </div>
                    <span className={`text-[13px] font-medium ${muted}`}>
                        {applications.length} {t('settings.storageCount')}
                    </span>
                </div>

                <div className="flex flex-wrap gap-2.5">
                    <button
                        type="button"
                        onClick={handleExportJSON}
                        className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2.5 text-[13px] cursor-pointer"
                    >
                        <Download className="w-3.5 h-3.5 text-ns-ink" />
                        {t('settings.exportBtn')}
                    </button>
                    <button
                        type="button"
                        disabled={importing}
                        onClick={() => importRef.current?.click()}
                        className="ns-btn-outline inline-flex items-center gap-2 px-4 py-2.5 text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                        <Upload className="w-3.5 h-3.5 text-ns-ink" />
                        {importing ? t('settings.importingBtn') : t('settings.importBtn')}
                    </button>
                    <input ref={importRef} type="file" accept=".json,application/json" onChange={e => void handleImportFile(e)} className="hidden" />
                </div>
            </div>

            {/* 6. Feedback */}
            <div className={`rounded-2xl border p-6 space-y-4 ${card}`}>
                <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-ns-ink" />
                    <h2 className="font-medium text-[20px] tracking-[-0.015em]">{t('settings.fbTitle')}</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                    {[t('settings.fbBug'), t('settings.fbSuggestion'), t('settings.fbOther')].map(opt => (
                        <button
                            type="button"
                            key={opt}
                            onClick={() => setFbType(opt)}
                            className={`rounded-xl px-3 py-1.5 text-[13px] font-medium border cursor-pointer ${
                                fbType === opt
                                    ? 'bg-ns-ink text-ns-bg border-ns-ink'
                                    : 'bg-ns-bg border-ns-border text-ns-ink'
                            }`}
                        >
                            {opt}
                        </button>
                    ))}
                </div>
                <textarea
                    rows={3}
                    value={fbMessage}
                    onChange={e => setFbMessage(e.target.value)}
                    placeholder={t('settings.fbSub')}
                    className={`w-full rounded-xl border p-3.5 text-sm outline-none bg-ns-bg border-ns-border text-ns-ink focus:border-ns-ink focus:bg-ns-bg`}
                />
                <div className="flex items-center justify-between">
                    <span className={`text-[13px] ${muted}`}>destek@kutluhangil.dev</span>
                    <button
                        type="button"
                        disabled={!fbMessage.trim() || fbSending}
                        onClick={() => void handleFeedback()}
                        className="ns-btn-primary px-5 py-2 text-[13px] disabled:opacity-50 cursor-pointer"
                    >
                        {fbSent ? t('settings.fbSent') : t('settings.fbSend')}
                    </button>
                </div>
            </div>

            {/* 7. Danger Zone */}
            <div className={`rounded-2xl border p-6 bg-rose-500/8 border-rose-500/25`}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-2 font-medium text-rose-600 ">
                            <Trash2 className="w-4 h-4" />
                            {t('settings.dangerTitle')}
                        </div>
                        <p className={`text-[13px] mt-1 ${muted}`}>{t('settings.wipeDesc')}</p>
                    </div>
                    {!showConfirmWipe ? (
                        <button
                            type="button"
                            onClick={() => setShowConfirmWipe(true)}
                            className="rounded-xl border border-rose-400/60 px-4 py-2 text-[13px] font-medium text-rose-600 hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                        >
                            {t('settings.wipeBtn')}
                        </button>
                    ) : (
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={() => setShowConfirmWipe(false)}
                                className="ns-btn-outline px-3.5 py-2 text-[13px] cursor-pointer"
                            >
                                {t('action.cancel')}
                            </button>
                            <button
                                type="button"
                                disabled={wiping}
                                onClick={() => void handleWipe()}
                                className="rounded-xl bg-rose-600 px-4 py-2 text-[13px] font-medium text-white hover:bg-rose-700 disabled:opacity-50 cursor-pointer"
                            >
                                {wiping ? t('settings.wiping') : t('settings.wipeConfirm')}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Settings;
