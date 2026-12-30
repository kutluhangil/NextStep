import { Link } from 'react-router-dom';
import { BrandMark } from '../components/common/BrandMark';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useLanguage } from '../lib/i18n';
import { SUPPORT_EMAIL } from '../sections/shared/links';

type Section = [title: string, ...paragraphs: string[]];

const TR: Section[] = [
    ['Kim işletiyor?', `NextStep’i Kutluhan Gül (ReBuildReBreak) işletir. Verilerinle ilgili her soru için: ${SUPPORT_EMAIL}`],
    ['Hangi veriler tutulur?',
        'Hesap: adın, e-posta adresin ve giriş bilgin. Şifreni biz görmeyiz; Google Firebase saklar.',
        'Başvurular: forma yazdığın her şey. İK yetkilisinin adı gibi başkasına ait bilgileri yalnız gerekiyorsa yaz.',
        'CV analizi: PDF dosyan yüklenmez, tarayıcında okunur. Okunan metin, puan ve öneriler hesabına kaydedilir. İlan karşılaştırması tarayıcında yapılır.',
        'Hatırlatmalar: e-posta hatırlatmalarını açarsan adresin ile açık başvurularının şirket, pozisyon, durum ve tarihleri sunucumuzda tutulur. Kapatınca silinir.',
        'Geri bildirim: bize yazdığın mesaj ve e-posta adresin.'],
    ['Ne için kullanılır?', 'Yalnız uygulamayı çalıştırmak için: kayıtlarını göstermek, istediğin hatırlatmaları göndermek ve mesajlarını yanıtlamak. Reklam yok, izleme aracı yok, veri satışı yok.'],
    ['Nerede durur?',
        'Başvurular ve CV analizi Google Firestore’un Belçika’daki (europe-west1) sunucularında durur. Girişi Google Firebase Authentication yapar; bu hizmet verileri ABD’de de işleyebilir.',
        'Site Türkiye’deki kendi sunucumuzdan, Cloudflare üzerinden yayınlanır. Hatırlatma ve geri bildirim mailleri açıksa Resend ile gönderilir.',
        'Tarayıcın, oturumun açık kalsın diye kayıtlarının bir kopyasını bu cihazda tutar. Çıkış yapınca başvurular ve CV analizi cihazdan silinir; giriş ekranı için seçtiysen yalnız e-posta adresin kalır.'],
    ['Ne kadar tutulur?', 'Sen silene kadar. Ayarlar’daki “Hesabımı sil” hesabını, başvurularını, CV analizini ve hatırlatmalarını hemen kaldırır. Bize gönderdiğin mailler posta kutumuzda kalır; silinmesini isteyebilirsin.'],
    ['Haklarında', `Verini Ayarlar’dan dışa aktarabilir, düzeltebilir ve silebilirsin. KVKK’nın 11. maddesindeki ve GDPR’daki haklarını kullanmak için ${SUPPORT_EMAIL} adresine yaz. Yanıttan memnun kalmazsan Kişisel Verileri Koruma Kurulu’na başvurabilirsin.`],
];
const EN: Section[] = [
    ['Who runs it?', `NextStep is run by Kutluhan Gül (ReBuildReBreak). For any question about your data: ${SUPPORT_EMAIL}`],
    ['What is stored?',
        'Account: your name, email address and sign-in details. We never see your password; Google Firebase stores it.',
        'Applications: everything you type into the form. Add details about other people, such as a recruiter’s name, only when you need them.',
        'CV analysis: your PDF is never uploaded, it is read in your browser. The extracted text, score and tips are saved to your account. Comparing with a job posting happens in your browser.',
        'Reminders: if you turn on email reminders, our server keeps your address and the company, position, status and dates of your open applications. Turning them off deletes this.',
        'Feedback: the message you send us and your email address.'],
    ['What is it used for?', 'Only to run the app: to show your records, send the reminders you asked for and answer your messages. No ads, no trackers, no selling of data.'],
    ['Where is it kept?',
        'Applications and CV analysis are kept on Google Firestore servers in Belgium (europe-west1). Google Firebase Authentication handles sign-in and may also process data in the United States.',
        'The site is served from our own server in Türkiye through Cloudflare. Reminder and feedback mails, when turned on, are sent with Resend.',
        'Your browser keeps a copy of your records on this device so that you stay signed in. Signing out removes the applications and CV analysis from the device; only your email address stays, if you chose to have it remembered.'],
    ['How long is it kept?', 'Until you delete it. “Delete my account” in Settings removes your account, applications, CV analysis and reminders right away. Mails you sent us stay in our mailbox; you can ask us to delete them.'],
    ['Your rights', `You can export, correct and delete your data in Settings. To use your rights under the GDPR or Türkiye’s KVKK (article 11), write to ${SUPPORT_EMAIL}. If our answer does not satisfy you, you can complain to your data protection authority.`],
];

const Privacy = () => {
    const { lang, setLang } = useLanguage();
    const tr = lang === 'tr';
    useDocumentTitle(tr ? 'Gizlilik' : 'Privacy');

    return (
        <div data-theme="light" className="min-h-screen bg-ns-bg text-ns-ink">
            <header className="flex h-[52px] items-center justify-between px-6 text-[14px] sm:px-8">
                <Link to="/" aria-label={tr ? 'Ana sayfa' : 'Home'}><BrandMark size={26} /></Link>
                <button type="button" onClick={() => setLang(tr ? 'en' : 'tr')} lang={tr ? 'en' : 'tr'} className="-mr-3 min-h-9 cursor-pointer rounded-md px-3 hover:bg-ns-surface">
                    {tr ? 'English' : 'Türkçe'}
                </button>
            </header>
            <main className="mx-auto max-w-[680px] px-6 pb-24 pt-14">
                <h1 className="ns-page-title">{tr ? 'Gizlilik' : 'Privacy'}</h1>
                <p className="mt-4 text-ns-muted">{tr ? 'Son güncelleme: 30 Aralık 2026' : 'Last updated: 30 December 2026'}</p>
                {(tr ? TR : EN).map(([title, ...paragraphs]) => (
                    <section key={title} className="mt-10">
                        <h2 className="text-[22px] font-medium tracking-[-0.015em]">{title}</h2>
                        {paragraphs.map(p => <p key={p} className="mt-3 text-[16px] leading-7">{p}</p>)}
                    </section>
                ))}
            </main>
        </div>
    );
};

export default Privacy;
