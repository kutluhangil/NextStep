/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from 'react';
import { safeStorage } from './safeStorage';

export type Lang = 'tr' | 'en';

const translations = {
    // ── Navigation
    'nav.dashboard': { tr: 'Anasayfa', en: 'Home' },
    'nav.applications': { tr: 'Başvurular', en: 'Applications' },
    'nav.analytics': { tr: 'Analiz', en: 'Analytics' },
    'nav.settings': { tr: 'Ayarlar', en: 'Settings' },
    'nav.cv': { tr: 'CV', en: 'CV' },

    // ── Dashboard
    'dashboard.hello': { tr: 'Merhaba', en: 'Hello' },
    'dashboard.noApps': { tr: 'İlk başvurunu eklemek için hazır mısın?', en: 'Ready to add your first application?' },
    'dashboard.appsTracked': { tr: 'başvuru takibinde', en: 'applications tracked' },
    'dashboard.activeProcess': { tr: 'aktif süreç', en: 'active process' },
    'dashboard.total': { tr: 'Toplam Başvuru', en: 'Total Applications' },
    'dashboard.thisMonth': { tr: 'Bu Ay', en: 'This Month' },
    'dashboard.positive': { tr: 'Olumlu Sonuç', en: 'Positive Result' },
    'dashboard.recentLabel': { tr: 'Son Hareketler', en: 'Recent Activity' },
    'dashboard.viewAll': { tr: 'Tümünü Gör →', en: 'View All →' },

    // ── Applications
    'apps.title': { tr: 'Başvurular', en: 'Applications' },
    'apps.search': { tr: 'Ara...', en: 'Search...' },
    'apps.noApps': { tr: 'Henüz başvuru yok', en: 'No applications yet' },
    'apps.delete': { tr: 'Sil', en: 'Delete' },
    'apps.open': { tr: 'İlanı Aç', en: 'Open Listing' },

    // ── Add Application
    'add.workType': { tr: 'Çalışma Biçimi', en: 'Work Type' },

    // ── Settings
    'settings.title': { tr: 'Ayarlar', en: 'Settings' },
    'settings.security': { tr: 'Güvenlik', en: 'Security' },
    'settings.appearance': { tr: 'Görünüm', en: 'Appearance' },
    'settings.data': { tr: 'Veri Yönetimi', en: 'Data Management' },
    'settings.danger': { tr: 'Tehlike Bölgesi', en: 'Danger Zone' },
    'settings.fbTitle': { tr: 'Geri Bildirim Gönder', en: 'Send Feedback' },
    'settings.fbSub': { tr: 'Hata mı buldun? Önerin mi var? Hemen ilet.', en: 'Found a bug? Have a suggestion? Let us know.' },
    'settings.fbBug': { tr: 'Hata / Bug', en: 'Bug Report' },
    'settings.fbSuggestion': { tr: 'Öneri', en: 'Suggestion' },
    'settings.fbOther': { tr: 'Diğer', en: 'Other' },
    'settings.fbSend': { tr: 'Gönder', en: 'Send' },
    'settings.fbSent': { tr: 'Mesajınız iletildi, teşekkürler!', en: 'Message sent, thank you!' },

    // ── Shared table columns
    'col.company':    { tr: 'Firma / Pozisyon', en: 'Company / Position' },
    'col.status':     { tr: 'Durum',            en: 'Status' },
    'col.date':       { tr: 'Tarih',            en: 'Date' },
    'col.platform':   { tr: 'Platform',          en: 'Platform' },
    'col.cv':         { tr: 'CV',               en: 'CV' },
    'col.test':       { tr: 'Test',             en: 'Test' },
    'col.listing':    { tr: 'İlan',             en: 'Listing' },

    // ── Shared actions
    'action.cancel':  { tr: 'İptal',       en: 'Cancel' },
    'action.delete':  { tr: 'Sil',         en: 'Delete' },
    'action.edit':    { tr: 'Düzenle',     en: 'Edit' },
    'action.detail':  { tr: 'Detay',       en: 'Detail' },
    'action.update':  { tr: 'Güncelle',    en: 'Update' },
    'action.view':    { tr: 'Görüntüle →', en: 'View →' },
    'action.deleting':{ tr: 'Siliniyor...', en: 'Deleting...' },
    'action.saving':  { tr: 'Kaydediliyor...', en: 'Saving...' },

    // ── Date locale helper
    'locale': { tr: 'tr-TR', en: 'en-US' },

    // ── Dashboard additions
    'dashboard.noAppsEmpty':  { tr: 'Henüz hiç başvuru eklemedin.', en: "You haven't added any applications yet." },
    'dashboard.emptyIcon':    { tr: '📭', en: '📭' },

    // ── Applications page
    'apps.allApps':          { tr: 'Tüm Başvurular',           en: 'All Applications' },
    'apps.trackLabel':       { tr: 'Takip',                    en: 'Tracking' },
    'apps.preparing':        { tr: 'Hazırlanıyor',             en: 'Preparing' },
    'apps.list':             { tr: 'Liste',                    en: 'List' },
    'apps.kanban':           { tr: 'Kanban',                   en: 'Kanban' },
    'apps.searchPlaceholder':{ tr: 'Firma veya pozisyon...',   en: 'Company or position...' },
    'apps.tagPlaceholder':   { tr: 'Etiket...',                en: 'Tag...' },
    'apps.allStatuses':      { tr: 'Tüm Durumlar',             en: 'All Statuses' },
    'apps.noResult':         { tr: 'Sonuç bulunamadı',         en: 'No results found' },
    'apps.noResultSub':      { tr: 'Filtreleri sıfırlayıp tekrar deneyin.', en: 'Reset filters and try again.' },
    'apps.noAppsTitle':      { tr: 'Henüz başvuru eklemediniz', en: 'No applications yet' },
    'apps.noAppsSub':        { tr: 'İlk başvurunuzu eklemek için Ekle butonunu kullanın.', en: 'Use the Add button to create your first application.' },
    'apps.clearFilters':     { tr: 'Filtreleri Temizle',       en: 'Clear Filters' },
    'apps.kanbanEmpty':      { tr: 'Boş',                      en: 'Empty' },
    'apps.pagination':       { tr: 'başvuru',                  en: 'applications' },
    'apps.deleteTitle':      { tr: 'Başvuruyu Sil',            en: 'Delete Application' },
    'apps.deleteMsg':        { tr: 'Bu başvuruyu kalıcı olarak silmek istediğinize emin misiniz?', en: 'Are you sure you want to permanently delete this application?' },
    'apps.confirmDelete':    { tr: 'Evet, Sil',                en: 'Yes, Delete' },
    'apps.detailTitle':      { tr: 'Başvuru Detayı',           en: 'Application Detail' },
    'apps.appDate':          { tr: 'Başvuru Tarihi',           en: 'Application Date' },
    'apps.processNotes':     { tr: 'Süreç Notları',            en: 'Process Notes' },
    'apps.noNotes':          { tr: 'Henüz not eklenmemiş.',    en: 'No notes added yet.' },
    'apps.motivationLetter': { tr: 'Motivasyon Yazısı',        en: 'Cover Letter' },
    'apps.interviewNotes':   { tr: 'Mülakat Notları',          en: 'Interview Notes' },
    'apps.tags':             { tr: 'Etiketler',                en: 'Tags' },
    'apps.assessmentTest':   { tr: 'Değerlendirme Testi',      en: 'Assessment Test' },
    'apps.goToTest':         { tr: 'Teste Git ↗',             en: 'Go to Test ↗' },
    'apps.priority':         { tr: 'Öncelik',                  en: 'Priority' },
    'apps.salaryRange':      { tr: 'Maaş Aralığı',            en: 'Salary Range' },
    'apps.hrExpert':         { tr: 'İK Uzmanı',               en: 'HR Expert' },
    'apps.interviewDate':    { tr: 'Mülakat Tarihi',           en: 'Interview Date' },
    'apps.followUpDate':     { tr: 'Takip Tarihi',             en: 'Follow-up Date' },
    'apps.offerAmount':      { tr: 'Teklif Tutarı',            en: 'Offer Amount' },

    // ── Settings additions
    'settings.personalization':   { tr: 'Kişiselleştirme',                  en: 'Personalization' },
    'settings.manage':            { tr: 'Hesap, güvenlik ve tercihlerinizi yönetin.', en: 'Manage your account, security and preferences.' },
    'settings.firstName':         { tr: 'Ad',                               en: 'First Name' },
    'settings.lastName':          { tr: 'Soyad',                            en: 'Last Name' },
    'settings.email':             { tr: 'E-posta',                          en: 'Email' },
    'settings.profileInfo':       { tr: 'Profil bilgileri hesabınızdan alınır.', en: 'Profile info is pulled from your account.' },
    'settings.signOut':           { tr: 'Oturumu Kapat',                    en: 'Sign Out' },
    'settings.securityTitle':     { tr: 'Güvenlik',                         en: 'Security' },
    'settings.securitySub':       { tr: 'Hesabınızı güvende tutmak için şifrenizi düzenli olarak güncelleyin.', en: 'Update your password regularly to keep your account secure.' },
    'settings.changePassword':    { tr: 'Şifre Değiştir',                   en: 'Change Password' },
    'settings.changePassDesc':    { tr: 'Son şifre değişikliği: Bilinmiyor', en: 'Last changed: Unknown' },
    'settings.activeSessions':    { tr: 'Aktif Oturumlar',                  en: 'Active Sessions' },
    'settings.activeSessionsDesc':{ tr: 'Farklı cihazlardaki oturumlarınızı görün ve kapatın', en: 'View and close sessions across devices' },
    'settings.appearanceTitle':   { tr: 'Görünüm',                          en: 'Appearance' },
    'settings.appearanceSub':     { tr: 'Arayüz teması ve görünüm tercihleri.', en: 'Interface theme and display preferences.' },
    'settings.themeRow':          { tr: 'Tema',                             en: 'Theme' },
    'settings.themeDesc':         { tr: 'Açık, Koyu veya sistem varsayılanı', en: 'Light, Dark or system default' },
    'settings.themeLight':        { tr: 'Açık',                             en: 'Light' },
    'settings.themeDark':         { tr: 'Koyu',                             en: 'Dark' },
    'settings.themeSystem':       { tr: 'Sistem',                           en: 'System' },
    'settings.langTitle':         { tr: 'Dil',                              en: 'Language' },
    'settings.langDesc':          { tr: 'Uygulama arayüz dili',            en: 'Application interface language' },
    'settings.notifTitle':        { tr: 'Bildirimler',                      en: 'Notifications' },
    'settings.notifSub':          { tr: 'Hangi uyarıları almak istediğinizi seçin.', en: 'Choose which alerts you want to receive.' },
    'settings.inactiveAlert':     { tr: 'Hareketsizlik Uyarısı',           en: 'Inactivity Alert' },
    'settings.browserNotif':      { tr: 'Tarayıcı Bildirimleri',           en: 'Browser Notifications' },
    'settings.browserNotifDesc':  { tr: 'Takip tarihi gelen başvurular için masaüstü bildirimi', en: 'Desktop notifications for follow-up due applications' },
    'settings.activeLabel':       { tr: 'Aktif ✓',                         en: 'Active ✓' },
    'settings.allowNotif':        { tr: 'İzin Ver',                        en: 'Allow' },
    'settings.dataTitle':         { tr: 'Veri Yönetimi',                   en: 'Data Management' },
    'settings.dataSub':           { tr: 'Başvuru verilerinizi dışa aktarın veya silin.', en: 'Export or delete your application data.' },
    'settings.exportTitle':       { tr: 'Verileri Dışa Aktar',             en: 'Export Data' },
    'settings.importTitle':       { tr: 'Verileri İçe Aktar',              en: 'Import Data' },
    'settings.importDesc':        { tr: 'Daha önce dışa aktarılan JSON yedeğini geri yükle', en: 'Restore a previously exported JSON backup' },
    'settings.importBtn':         { tr: 'JSON Yükle',                      en: 'Upload JSON' },
    'settings.importingBtn':      { tr: 'Aktarılıyor...',                  en: 'Importing...' },
    'settings.exportBtn':         { tr: 'JSON İndir',                      en: 'Download JSON' },
    'settings.storageTitle':      { tr: 'Depolama',                        en: 'Storage' },
    'settings.storageDesc':       { tr: 'Veriler Firebase Firestore ve yerel olarak saklanır', en: 'Data stored on Firebase Firestore and locally' },
    'settings.storageCount':      { tr: 'başvuru',                         en: 'applications' },
    'settings.dangerTitle':       { tr: 'Tehlike Bölgesi',                 en: 'Danger Zone' },
    'settings.dangerSub':         { tr: 'Bu işlemler geri alınamaz. Dikkatli olun.', en: 'These actions cannot be undone. Be careful.' },
    'settings.wipeTitle':         { tr: 'Tüm Verileri Sil',               en: 'Delete All Data' },
    'settings.wipeDesc':          { tr: 'Tüm başvurular, geçmiş ve ayarlar kalıcı olarak silinir.', en: 'All applications, history and settings will be permanently deleted.' },
    'settings.wipeBtn':           { tr: 'Tüm Verileri Sil',               en: 'Delete All Data' },
    'settings.wipeWarning':       { tr: '⚠️ Bu işlem geri alınamaz!',     en: '⚠️ This action cannot be undone!' },
    'settings.wipeWarningDesc':   { tr: 'Tüm başvuru verileri kalıcı olarak silinecek. Emin misiniz?', en: 'All application data will be permanently deleted. Are you sure?' },
    'settings.wipeConfirm':       { tr: 'Evet, Sil',                      en: 'Yes, Delete' },
    'settings.wiping':            { tr: 'Siliniyor...',                    en: 'Deleting...' },
    'settings.themeUpdated':      { tr: 'Tema güncellendi',                en: 'Theme updated' },
    'settings.prefUpdated':       { tr: 'Tercih güncellendi',              en: 'Preference updated' },
    'settings.langChanged':       { tr: 'Dil değiştirildi',                en: 'Language changed' },
    'settings.oneSession':        { tr: 'Tek oturum aktif — bu cihaz',    en: 'One active session — this device' },
    'settings.passwordSoon':      { tr: 'Şifre güncelleme yakında aktif olacak', en: 'Password update coming soon' },
    'settings.notifGranted':      { tr: 'Bildirim izni verildi ✓',        en: 'Notification permission granted ✓' },
    'settings.notifDenied':       { tr: 'Bildirim izni reddedildi',        en: 'Notification permission denied' },
    'settings.notifUnsupported':  { tr: 'Bu tarayıcı bildirimleri desteklemiyor', en: 'Notifications not supported in this browser' },
    'settings.importedCount':     { tr: 'başvuru içe aktarıldı ✓',        en: 'applications imported ✓' },
    'settings.noValidApps':       { tr: 'Geçerli başvuru bulunamadı.',    en: 'No valid applications found.' },
    'settings.nothingNew':        { tr: 'Yedekteki başvuruların hepsi zaten kayıtlı.', en: 'Every application in the backup is already here.' },
    'settings.fbMailApp':         { tr: 'Mesajın e-posta uygulamanda açıldı. Göndermek için oradan devam et.', en: 'Your message is open in your mail app. Send it from there.' },
    'apps.exportFailed':          { tr: 'Dosya oluşturulamadı. Tekrar dene.', en: 'Could not create the file. Please try again.' },
    'settings.jsonError':         { tr: 'JSON dosyası okunamadı.',         en: 'Could not read JSON file.' },
    'settings.exportedCount':     { tr: 'başvuru dışa aktarıldı',         en: 'applications exported' },

    // ── Analytics
    'analytics.title':     { tr: 'Analiz',                  en: 'Analytics' },
    'analytics.label':     { tr: 'ANALİZ',                  en: 'ANALYTICS' },
    'analytics.noData':    { tr: 'Henüz yeterli veri yok.', en: 'Not enough data yet.' },
    'analytics.byStatus':  { tr: 'Durum Dağılımı',          en: 'Status Breakdown' },
    'analytics.byMonth':   { tr: 'Aylık Başvurular',        en: 'Monthly Applications' },
    'analytics.byPlatform':{ tr: 'Platforma Göre',          en: 'By Platform' },
    'analytics.byPosition':{ tr: 'Pozisyona Göre',          en: 'By Position' },
    'analytics.topCompany':{ tr: 'En Çok Başvurulan',       en: 'Most Applied' },
    'analytics.successRate':{ tr: 'Başarı Oranı',           en: 'Success Rate' },
    'analytics.total':     { tr: 'Toplam',                  en: 'Total' },
    'analytics.applications':{ tr: 'başvuru',               en: 'applications' },

} as const;

type TranslationKey = keyof typeof translations;

interface LangContextType {
    lang: Lang;
    setLang: (l: Lang) => void;
    t: (key: TranslationKey) => string;
}

const LangContext = createContext<LangContextType>({
    lang: 'tr',
    setLang: () => { },
    t: (key) => translations[key]?.tr ?? key,
});

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
    const [lang, setLangState] = useState<Lang>(() => {
        return (safeStorage.get('nextstep-lang') as Lang) ?? 'tr';
    });

    const setLang = (l: Lang) => {
        setLangState(l);
        safeStorage.set('nextstep-lang', l);
    };

    // Follows a change made in another tab, or between the landing page and its demo.
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key === 'nextstep-lang' && (e.newValue === 'tr' || e.newValue === 'en')) setLangState(e.newValue);
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const t = (key: TranslationKey): string =>
        translations[key]?.[lang] ?? translations[key]?.tr ?? key;

    return (
        <LangContext.Provider value={{ lang, setLang, t }}>
            {children}
        </LangContext.Provider>
    );
};

export const useLanguage = () => useContext(LangContext);
