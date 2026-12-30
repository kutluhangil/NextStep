import { fold } from './cvAnalysis.ts';

/** Skills worth naming on a CV. Other spellings follow the name. */
const SKILLS: string[][] = [
    ['JavaScript', 'js'], ['TypeScript', 'ts'], ['React', 'reactjs', 'react.js'], ['React Native'], ['Next.js', 'nextjs'], ['Vue', 'vuejs', 'vue.js'],
    ['Angular'], ['Svelte'], ['HTML', 'html5'], ['CSS', 'css3'], ['Sass', 'scss'], ['Tailwind', 'tailwindcss'], ['Redux'], ['jQuery'],
    ['Node.js', 'nodejs', 'node'], ['Express', 'expressjs'], ['NestJS'], ['Python'], ['Django'], ['Flask'], ['FastAPI'], ['Java'], ['Spring', 'spring boot'],
    ['Kotlin'], ['Swift'], ['SwiftUI'], ['Flutter'], ['Dart'], ['C#'], ['C++'], ['.NET', 'dotnet', 'asp.net'], ['PHP'], ['Laravel'], ['Ruby'], ['Golang'], ['Rust'], ['Scala'],
    ['SQL'], ['PostgreSQL', 'postgres'], ['MySQL'], ['MSSQL', 'sql server'], ['Oracle'], ['MongoDB'], ['Redis'], ['Elasticsearch'], ['Kafka'], ['RabbitMQ'],
    ['Firebase'], ['Supabase'], ['GraphQL'], ['REST API', 'restful', 'rest apis'], ['Microservices', 'mikroservis', 'microservice'], ['Docker'], ['Kubernetes', 'k8s'],
    ['AWS'], ['Azure'], ['Google Cloud', 'gcp'], ['Terraform'], ['Linux'], ['Git', 'github', 'gitlab'], ['CI/CD'], ['Jenkins'], ['DevOps'],
    ['Jest'], ['Cypress'], ['Playwright'], ['Selenium'], ['Unit test', 'unit testing', 'birim test'], ['Agile', 'çevik'], ['Scrum'], ['Kanban'], ['Jira'], ['Confluence'],
    ['Figma'], ['Photoshop'], ['Illustrator'], ['UX'], ['UI'], ['Wireframe'], ['Excel'], ['PowerPoint'], ['Power BI'], ['Tableau'], ['SAP'], ['ERP'], ['CRM'], ['Salesforce'], ['HubSpot'],
    ['Google Analytics', 'ga4'], ['SEO'], ['SEM'], ['Google Ads', 'adwords'], ['Meta Ads', 'facebook ads'], ['E-ticaret', 'e-commerce', 'ecommerce'], ['Amazon'], ['Shopify'],
    ['Machine learning', 'makine öğrenmesi', 'makine öğrenimi'], ['Deep learning', 'derin öğrenme'], ['TensorFlow'], ['PyTorch'], ['Pandas'], ['LLM'], ['Yapay zeka', 'artificial intelligence'],
    ['Veri analizi', 'data analysis'], ['Proje yönetimi', 'project management'], ['Ürün yönetimi', 'product management'], ['Müşteri ilişkileri', 'customer relations'],
    ['Müşteri hizmetleri', 'customer service', 'customer support'], ['Raporlama', 'reporting'], ['Bütçe', 'budget'], ['Muhasebe', 'accounting'], ['Satış', 'sales'], ['Pazarlama', 'marketing'],
    ['Sosyal medya', 'social media'], ['İçerik', 'content'], ['Lojistik', 'logistics'], ['Tedarik zinciri', 'supply chain'], ['Operasyon', 'operations'], ['Kalite', 'quality assurance'],
    ['İngilizce', 'english'], ['Almanca', 'german'], ['Fransızca', 'french'], ['Ehliyet', 'driving licence', 'driving license'], ['Takım çalışması', 'teamwork'], ['Liderlik', 'leadership'], ['İletişim becerileri', 'communication skills'],
];

const STOP_WORDS = new Set(fold(`
    about able also and any are based been being both but can candidate company each etc for from has have including into its job join
    looking more must new not our out over own people per role should some strong such team than that the their them they this through
    using very via want was well what when where which who will with within work working would you your years experience position requirements
    acik ait alan alaninda ama ancak arayan ariyoruz aday adaylar adaylarin bir biri birlikte bize bizim boyunca bu bulunan calisma calisacak calismak
    da daha de deneyim deneyimi deneyimli diger dolayi en ekibimize ekip gibi gerekli gore hakim hakkinda hem her icin ile ilan ilgili ilgi is ise istanbul iyi
    kadar kendi konusunda konularinda kisi mezun mezunu nitelikler olan olarak olmak olmasi olup onemli sahibi sahip sirket son sonra tercihen tum tam
    uygun uzere uzerinde var ve veya ya yani yapma yapmak yeni yer yil yila yilla yonelik zaman zamanli aranan pozisyon genel tanimi bilgi bilgisi
`).split(/\s+/));

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Short names must stand alone; longer ones may carry a Turkish suffix (Docker'da, raporlaması). */
function mentions(text: string, term: string) {
    const folded = escapeRegExp(fold(term));
    const tail = folded.length >= 5 ? '' : '(?![a-z0-9+#])';
    return new RegExp(`(?:^|[^a-z0-9.+#])${folded}${tail}`).test(text);
}

/** Turkish endings change the end of a word, so longer words are compared by their start. */
const stem = (word: string) => (word.length > 6 ? word.slice(0, Math.max(5, word.length - 3)) : word);

function frequentWords(text: string, skip: string) {
    const groups = new Map<string, { word: string; count: number }>();
    for (const word of text.match(/\p{L}{4,}/gu) ?? []) {
        const folded = fold(word);
        if (STOP_WORDS.has(folded) || skip.includes(folded)) continue;
        const group = groups.get(stem(folded));
        if (group) group.count += 1;
        else groups.set(stem(folded), { word: word.toLocaleLowerCase('tr'), count: 1 });
    }
    return [...groups].filter(([, g]) => g.count > 1).sort((a, b) => b[1].count - a[1].count).slice(0, 10)
        .map(([key, g]) => ({ key, label: g.word }));
}

export interface JobMatch {
    score: number;
    matched: string[];
    missing: string[];
}

/** Named skills count three times as much as words the posting merely repeats. */
export function matchJob(cvText: string, jobText: string): JobMatch | null {
    const cv = fold(cvText);
    const job = fold(jobText);
    const skills = SKILLS.filter(names => names.some(name => mentions(job, name)));
    const words = frequentWords(jobText, fold(skills.flat().join(' ')));
    const terms = [
        ...skills.map(names => ({ label: names[0], weight: 3, found: names.some(name => mentions(cv, name)) })),
        ...words.map(({ key, label }) => ({ label, weight: 1, found: new RegExp(`(?:^|[^a-z])${key}`).test(cv) })),
    ];
    if (terms.length < 3) return null;
    const total = terms.reduce((sum, t) => sum + t.weight, 0);
    const found = terms.reduce((sum, t) => sum + (t.found ? t.weight : 0), 0);
    return {
        score: Math.round((found / total) * 100),
        matched: terms.filter(t => t.found).map(t => t.label),
        missing: terms.filter(t => !t.found).map(t => t.label),
    };
}
