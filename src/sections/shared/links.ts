import type { Copy } from './playback';

export const GITHUB_URL = 'https://github.com/kutluhangil/NextStep';
export const SUPPORT_EMAIL = 'destek@kutluhangil.dev';

/** Everything the ⌘K palette can jump to. */
export function searchTargets(c: Copy) {
    return [
        { label: c('Başvuru listesi', 'Application list'), words: 'liste takip tracker list', href: '#tools' },
        { label: c('Kanban panosu', 'Kanban board'), words: 'pano sütun board columns', href: '#tools' },
        { label: c('Takip hatırlatma', 'Follow-up reminders'), words: 'bildirim tarih alert reminder', href: '#tools' },
        { label: c('Başvuru aşamaları', 'Application stages'), words: 'mülakat teklif ret durum interview offer status', href: '#stages' },
        { label: c('CV sürümleri', 'CV versions'), words: 'özgeçmiş belge resume version', href: '#cv' },
        { label: c('ATS puanı', 'ATS score'), words: 'cv pdf analiz skor resume audit', href: '#ats' },
        { label: c('Excel, PDF ve JSON çıktısı', 'Excel, PDF and JSON export'), words: 'dışa aktar yedek export backup', href: '#workspace' },
        { label: c('Senaryolar', 'Scenarios'), words: 'yeni mezun uzaktan stories graduate remote', href: '#scenarios' },
        { label: c('Giriş yap', 'Log in'), words: 'oturum hesap login account', href: '/login' },
        { label: c('Hesap oluştur', 'Create an account'), words: 'kayıt üye register sign up', href: '/register' },
    ];
}
