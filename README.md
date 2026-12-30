<div align="center">

<img src="docs/media/hero.svg" alt="NextStep — an application card moves across the kanban to Offer while a CV gets its ATS score" width="100%">

<p>
  <img alt="React" src="https://img.shields.io/badge/React%2019-Tailwind%204-8b7bff?style=for-the-badge&labelColor=3b2a6e">
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-Auth%20%2B%20Firestore-ff8ad8?style=for-the-badge&labelColor=3b2a6e">
  <img alt="Exports" src="https://img.shields.io/badge/export-Excel%20%C2%B7%20PDF%20%C2%B7%20JSON-4ee6b0?style=for-the-badge&labelColor=3b2a6e">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-8b7bff?style=for-the-badge&labelColor=3b2a6e">
</p>

<p><em>A bilingual job application tracker: every company, recruiter, interview and follow-up in one place,<br>
a board to see where each one stands, and an ATS check for the CV you send.</em></p>

<a href="public/screen-dashboard.png"><img src="public/screen-dashboard.png" alt="The NextStep dashboard" width="100%"></a>

</div>

<img src="docs/media/divider.svg" width="100%" alt="">

## The idea

A job search turns into a spreadsheet with forty rows and no memory: which version of the CV went where, who the recruiter was, when the technical round is, whether anyone ever answered. NextStep keeps all of that per application, shows it as a list or a kanban board, reminds you when something has gone quiet, and checks your CV before you send it.

> **The CV never leaves your browser to be scored.** The PDF is read with `pdf.js` on the page and scored by a plain function: keywords, sections, length and contact details.

<img src="docs/media/divider.svg" width="100%" alt="">

## Features

| | |
|---|---|
| **Dashboard** | Totals, this month, in progress and offers, plus recent activity. |
| **List and kanban** | Switch between a sortable list and a board grouped by status. |
| **Ten statuses** | In progress, awaiting interview, technical interview, HR interview, case / assignment, offer received, positive, rejected, cancelled, no response. |
| **Rich records** | Role, country, work type (remote, hybrid, office), contract (full-time, part-time, internship, contract, freelance), salary range with currency and period, platform, CV version, motivation, test link, HR name and email, interview date and notes, follow-up date, offer amount, rejection reason, priority, tags and notes. |
| **Edit and quick view** | A full edit page per application and a side panel for a quick look. |
| **Filters** | Search by company or role, filter by status, sort by date or company. |
| **Reminders** | A follow-up is due a week after applying, or on the day you pick. Browser notifications, plus optional mails: follow-ups, the day before an interview, and a Monday summary. |
| **No reply?** | After three silent weeks the dashboard offers to mark an application “No response” or wait another week. |
| **Save from a posting** | A bookmark or a Chrome extension sends the open posting (company, role, link, text) to a filled form. Tried on LinkedIn, Kariyer.net, Eleman.net, Remote OK and Greenhouse page layouts. |
| **Interview to calendar** | Google Calendar link or an `.ics` file for Apple and Outlook. |
| **Export and import** | Excel (SheetJS), PDF (jsPDF tables) and JSON backups; restore from JSON. |
| **CV analysis** | Drop a PDF and get an ATS score out of 100 with tips for what is missing. |
| **CV against a posting** | Paste a posting and see a match score, and which of its skills and repeated words your CV lacks. |
| **Analytics** | An application funnel, status breakdown and monthly trends. |
| **TR / EN, light and dark** | A language provider for both languages and a theme switch. |
| **Privacy** | A plain-language privacy page, and an account deletion that removes the account, applications, CV analysis and reminders. |
| **Feedback** | A feedback form in settings; without a mail key it opens your mail app. |

<table>
  <tr>
    <td width="33%"><img src="public/screen-applications.png" alt="Applications list"></td>
    <td width="33%"><img src="public/screen-cv.png" alt="CV analysis"></td>
    <td width="33%"><img src="public/screen-analytics.png" alt="Analytics"></td>
  </tr>
  <tr>
    <td align="center"><code>/applications</code></td>
    <td align="center"><code>/cv</code> · ATS score</td>
    <td align="center"><code>/analytics</code></td>
  </tr>
</table>

<img src="docs/media/divider.svg" width="100%" alt="">

## How the ATS score adds up

| Part | Points | What it checks |
|---|---|---|
| Keywords | 30 | Common skill and role keywords found in the text |
| Sections | 25 | Experience, education, skills and contact headings (in English or Turkish) |
| Length | 20 | Full marks from about 300 words |
| Email | 10 | An email address is present |
| Phone | 10 | A phone number is present |
| Links | 5 | GitHub, LinkedIn, a portfolio or Behance |

Each missing part turns into a tip, and the result can be saved to your account.

<img src="docs/media/divider.svg" width="100%" alt="">

## How it fits together

```mermaid
flowchart LR
  U[You] --> APP[React 19 · Vite<br/>zustand store]
  APP <--> FS[(Firestore<br/>applications · CV analyses)]
  APP --> AUTH[Firebase Auth<br/>email · Google]
  CV[CV PDF] --> PDFJS[pdf.js in the browser] --> ATS[ATS score]
  APP --> EXP[Excel · PDF · JSON]
  EXT[Bookmark · Chrome extension] --> APP
  APP -->|open applications, only if turned on| MAIL[server/ · reminder mails] --> RS[Resend]
```

| Route | Page |
|---|---|
| `/` | Landing page |
| `/demo.html` | The app on sample data, framed in the landing page laptop; memory only, no account |
| `/login` · `/register` · `/forgot-password` | Auth |
| `/dashboard` · `/analytics` | Overview and charts |
| `/applications` · `/add` · `/edit/:id` | The tracker |
| `/cv` | CV analysis |
| `/settings` | Language, theme, reminders, save from a posting, export / import, feedback, delete account |
| `/privacy` | What is stored, where, and how to delete it |

<img src="docs/media/divider.svg" width="100%" alt="">

## Türkçe özet

**NextStep**, iş arayanlar için iki dilli bir başvuru takip uygulaması. Her şirketi, işe alım sorumlusunu, mülakat tarihini, maaş aralığını, CV sürümünü ve takip hatırlatmasını tek kayıtta tutuyor; başvurular liste ya da on durumlu Kanban panosunda görünüyor. Excel, PDF ve JSON dışa aktarma, JSON'dan geri yükleme, analitik grafikler ve CV için 100 üzerinden ATS puanı var. İlanlar yer imi ya da Chrome eklentisiyle tek tıkla forma aktarılıyor, CV ile karşılaştırılıyor; mülakatlar takvime ekleniyor, üç hafta yanıt gelmeyen başvurular için öneri çıkıyor. CV tarayıcıda okunup puanlanıyor.

<img src="docs/media/divider.svg" width="100%" alt="">

## Development

```sh
npm install
npm run dev      # http://localhost:5173
npm run build
npm run lint
npm test
```

`.env` takes the seven `VITE_FIREBASE_*` values.

The live site, [nextstep.kutluhangil.dev](https://nextstep.kutluhangil.dev), runs on a home server behind a Cloudflare Tunnel. `deploy/deploy.sh` lints, tests, builds and publishes it; it needs `deploy/tunnel.env`, which stays out of git. `deploy/firestore-rules.sh` publishes the Firestore rules.

Reminder and feedback mails stay off until `deploy/.env` (also out of git) holds `RESEND_API_KEY`, a Resend key with sending access to `kutluhangil.dev`. The settings page shows the mail options once the key is there. Mails go out after 09:00 Istanbul time, only to confirmed addresses, at most one a day per person.

```
src/pages/            Landing, auth, Dashboard, Applications, Add / Edit, Analytics, CV, Settings, Privacy
src/sections/         the seven landing page sections, each with its own scoped CSS
src/components/       layout (top bar, about), auth shell, application form, settings, common
src/demo/             the landing page demo: sample data and a sandboxed store
deploy/firestore.rules  who can read and write which record
src/store/            useAppStore: the application model and statuses
src/lib/              firebase, auth and Firestore services, i18n, follow-up dates, calendar, CV and posting match
extension/            the Chrome extension; capture.js is also the bookmark
server/               serves the build and sends the reminder mails (Node 24, no dependencies)
tests/                tests for src/lib
deploy/               Docker Compose setup and deploy script
public/               screenshots and landing page images (sources in docs/media/CREDITS.md)
```

<div align="center">
<br>
<a href="https://github.com/kutluhangil"><img src="docs/media/signature.svg" width="100%" alt="Built by kutluhangil"></a>
<sub>MIT licensed · track jobs, polish CVs, land offers · companies and scores in the banner and screenshots are invented.</sub>
</div>
