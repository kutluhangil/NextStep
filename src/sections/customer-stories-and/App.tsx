import { Link } from 'react-router-dom';
import { MascotAvatar, type MascotId } from '../../components/mascots';
import { Stage } from '../shared/Stage';
import { useCopy } from '../shared/playback';
import { Film } from './films';
import './style.css';
import './overrides.css';

export default function Scenarios() {
    const c = useCopy();
    const stories: { name: string; role: string; face: MascotId; bg: string; text: string; feature: string }[] = [
        { name: c('Yeni mezun', 'New graduate'), role: c('İlk işini arıyor', 'Looking for a first job'), face: 'mint', bg: '#c8f7d4', text: c('Haftada on ilana başvuruyorsan hangisine ne gönderdiğini unutmak kolay. Her başvuruyu ekle, yanıt gelmeyenleri bir bakışta ayır.', 'Ten applications a week blur together fast. Log each one and spot the silent ones at a glance.'), feature: c('Liste ve durumlar', 'List and statuses') },
        { name: c('Kariyer değiştiren', 'Career switcher'), role: c('Birden çok CV kullanıyor', 'Uses more than one CV'), face: 'duo', bg: '#ffe0cc', text: c('Eski mesleğin için bir CV, yenisi için başka bir CV. Hangisinin mülakat getirdiğini analiz ekranı gösterir.', 'One CV for the old field, another for the new. Analytics shows which one gets interviews.'), feature: c('CV sürümleri', 'CV versions') },
        { name: c('Uzaktan çalışan', 'Remote worker'), role: c('Farklı ülkelere başvuruyor', 'Applies across countries'), face: 'beats', bg: '#ffd9f4', text: c('Şehir, ülke, para birimi ve çalışma biçimi başvurunun içinde durur. Teklifleri yan yana koymak kolaylaşır.', 'City, country, currency and work style stay on the record, so offers are easy to compare.'), feature: c('Konum ve maaş', 'Location and salary') },
        { name: c('Çalışırken arayan', 'Employed and looking'), role: c('Vakti az', 'Short on time'), face: 'tri', bg: '#e4d9ff', text: c('Gün içinde takip yapacak zamanın yok. Tarihi bir kez gir, günü gelince panelde ve bildirimde karşına çıksın.', 'No time to chase during the day? Set the date once and it shows up when it matters.'), feature: c('Takip hatırlatma', 'Follow-up reminders') },
        { name: c('Stajyer adayı', 'Internship seeker'), role: c('Çok aşamalı süreçlerde', 'In multi-step processes'), face: 'star', bg: '#fff1c2', text: c('İK görüşmesi, vaka, teknik mülakat: her şirketin sırası farklı. Kanban panosunda kimin nerede olduğunu gör.', 'HR call, case study, technical round: every company differs. The Kanban board keeps track.'), feature: c('Kanban panosu', 'Kanban board') },
        { name: c('Tasarımcı', 'Designer'), role: c('CV’sini sadeleştiriyor', 'Tidying up a CV'), face: 'bot', bg: '#dcebff', text: c('Güzel görünen CV her zaman okunabilir olmaz. ATS puanı başlıkları ve iletişim bilgisini kontrol eder.', 'A pretty CV is not always a readable one. The ATS score checks headings and contact details.'), feature: c('ATS puanı', 'ATS score') },
    ];
    return (
        <section className="customer-stories" aria-labelledby="stories-title">
            <header className="intro">
                <h2 id="stories-title">{c('Hangi yoldan gidersen git', 'Whatever path you are on')}</h2>
                <p>{c('Herkes farklı arar. NextStep’in altı farklı durumda nasıl işe yaradığına bak.', 'Everyone searches differently. See how NextStep helps in six situations.')}</p>
                <Link className="explore" to="/register">{c('Kendi listeni başlat', 'Start your own list')}</Link>
            </header>
            <div className="carousel">
                <div className="edge left" /><div className="edge right" />
                <div className="track">
                    {[...stories, ...stories].map((s, i) => (
                        <article key={i} className={`story ${i % 2 ? 'reverse' : ''}`} aria-hidden={i >= stories.length || undefined}>
                            <div className="testimonial">
                                <div className="words">
                                    <div className="person">
                                        <span className="portrait" style={{ background: s.bg }}><MascotAvatar id={s.face} size={56} paused /></span>
                                        <div><div className="name">{s.name}</div><div className="role">{s.role}</div></div>
                                    </div>
                                    <p>{s.text}</p>
                                </div>
                                <span className="feature">{s.feature}</span>
                            </div>
                            <div className="film"><Stage width={442} height={442}><Film index={i % stories.length} /></Stage><span className="film-border" /></div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
}
