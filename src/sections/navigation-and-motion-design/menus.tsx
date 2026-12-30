import type { ReactNode } from 'react';
import { Bell, Columns3, FileJson, FileSpreadsheet, FileText, Files, KeyRound, LayoutList, LogIn, PieChart, ScanSearch, UserPlus } from 'lucide-react';
import type { MascotId } from '../../components/mascots';
import type { Copy } from '../shared/playback';

interface Item {
    title: string;
    text: string;
    href: string;
    icon?: ReactNode;
    thumb?: { id: MascotId; bg: string };
}
export interface Menu {
    id: string;
    label: string;
    columns: { heading: string; items: Item[] }[];
}

export function buildMenus(c: Copy): Menu[] {
    return [
        {
            id: 'Products',
            label: c('Ürün', 'Product'),
            columns: [
                {
                    heading: c('Çalışma alanı', 'Workspace'),
                    items: [
                        { title: c('Başvuru takibi', 'Application tracking'), text: c('Şirket, maaş, kişi ve tarih tek kayıtta', 'Company, salary, contact and dates in one record'), href: '#workspace', thumb: { id: 'mint', bg: '#d5fbf1' } },
                        { title: c('CV ve ATS puanı', 'CV and ATS score'), text: c('PDF CV için 5 eksenli puan', 'A five-axis score for your PDF CV'), href: '#ats', thumb: { id: 'bot', bg: '#dcebff' } },
                        { title: c('Aşamalar', 'Stages'), text: c('İlk başvurudan teklife 10 hazır durum', 'Ten ready stages from first click to offer'), href: '#stages', thumb: { id: 'star', bg: '#fff1c2' } },
                    ],
                },
                {
                    heading: c('Görünümler', 'Views'),
                    items: [
                        { title: c('Liste', 'List'), text: c('Ara, süz, tarihe göre sırala', 'Search, filter and sort by date'), href: '#tools', icon: <LayoutList /> },
                        { title: 'Kanban', text: c('Her aşama için bir sütun', 'One column per stage'), href: '#tools', icon: <Columns3 /> },
                        { title: c('Analiz', 'Analytics'), text: c('Dönüşüm hunisi ve yanıt süreleri', 'Conversion funnel and response times'), href: '#metrics', icon: <PieChart /> },
                    ],
                },
            ],
        },
        {
            id: 'Tools',
            label: c('Araçlar', 'Tools'),
            columns: [
                {
                    heading: c('Dışa aktar', 'Export'),
                    items: [
                        { title: 'Excel', text: c('Tüm liste .xlsx olarak', 'Your whole list as .xlsx'), href: '#workspace', icon: <FileSpreadsheet /> },
                        { title: 'PDF', text: c('Paylaşmaya hazır rapor', 'A report ready to share'), href: '#workspace', icon: <FileText /> },
                        { title: 'JSON', text: c('Yedekle, sonra geri yükle', 'Back up, then restore'), href: '#metrics', icon: <FileJson /> },
                    ],
                },
                {
                    heading: c('Yardımcılar', 'Helpers'),
                    items: [
                        { title: c('CV tarayıcı', 'CV scanner'), text: c('Eksik başlıkları gösterir', 'Points out missing sections'), href: '#ats', icon: <ScanSearch /> },
                        { title: c('CV sürümleri', 'CV versions'), text: c('Hangi CV nereye gitti?', 'Which CV went where?'), href: '#cv', icon: <Files /> },
                        { title: c('Takip bildirimi', 'Follow-up alerts'), text: c('Tarihi gelince tarayıcı bildirimi', 'A browser alert on the day'), href: '#tools', icon: <Bell /> },
                    ],
                },
            ],
        },
        {
            id: 'Account',
            label: c('Hesap', 'Account'),
            columns: [
                {
                    heading: c('Hesabın', 'Your account'),
                    items: [
                        { title: c('Hesap oluştur', 'Create an account'), text: c('E-posta ya da Google ile', 'With email or Google'), href: '/register', icon: <UserPlus /> },
                        { title: c('Giriş yap', 'Log in'), text: c('Kaldığın yerden devam et', 'Pick up where you left off'), href: '/login', icon: <LogIn /> },
                        { title: c('Şifre sıfırla', 'Reset password'), text: c('Bağlantı e-postana gelir', 'We email you a link'), href: '/forgot-password', icon: <KeyRound /> },
                    ],
                },
            ],
        },
    ];
}
