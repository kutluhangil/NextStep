<div align="center">

<img src="docs/media/hero.svg" alt="NextStep — one dashboard for every job application" width="100%">

<p>
  <a href="https://job-tracking-web-form.vercel.app"><img alt="Live" src="https://img.shields.io/badge/live-open%20NextStep-8b5cf6?style=for-the-badge&labelColor=080616"></a>
  <img alt="React 19" src="https://img.shields.io/badge/React%2019-Tailwind%204-22d3ee?style=for-the-badge&labelColor=080616">
  <img alt="Firebase" src="https://img.shields.io/badge/Firebase-auth%20%2B%20data-f472b6?style=for-the-badge&labelColor=080616">
  <img alt="License" src="https://img.shields.io/badge/license-MIT-8b5cf6?style=for-the-badge&labelColor=080616">
</p>

<p><em>A bilingual job application tracker for serious job seekers.<br>
Every company, recruiter, interview round and follow-up in one place, with AI help on your CV.</em></p>

<img src="public/screen-dashboard.png" alt="The NextStep dashboard" width="100%">

</div>

<img src="docs/media/divider.svg" width="100%" alt="">

## Features

| | |
|---|---|
| **Live dashboard** | Totals, this month, in progress and offers, plus recent activity. |
| **Kanban board** | Applications grouped by status at a glance. |
| **Rich tracking** | Role, salary range, location, work type, contract, HR contact, interview dates, reminders and tags. |
| **Detail and edit** | A full edit page per application and a side panel for quick looks. |
| **Filters** | Search by company or role, filter across ten statuses, sort by date or company. |
| **Export and import** | Excel, PDF and JSON backups, and restore from JSON. |
| **CV analysis** | Drop a PDF to get an ATS score across five categories, then chat with Gemini for tailored feedback. |
| **Analytics** | Funnel and response-rate charts. |

<table>
  <tr>
    <td width="33%"><img src="public/screen-applications.png" alt="Applications list"></td>
    <td width="33%"><img src="public/screen-cv.png" alt="CV analysis"></td>
    <td width="33%"><img src="public/screen-analytics.png" alt="Analytics"></td>
  </tr>
  <tr>
    <td align="center"><code>applications</code></td>
    <td align="center"><code>cv</code> · ATS score</td>
    <td align="center"><code>analytics</code></td>
  </tr>
</table>

<img src="docs/media/divider.svg" width="100%" alt="">

## Türkçe özet

**NextStep**, iş arayanlar için iki dilli bir başvuru takip uygulaması. Dağınık tablolar yerine her şirketi, işe alım sorumlusunu, mülakat turunu ve takip hatırlatmasını tek panelde tutuyor. Kanban görünümü, gelişmiş filtreler, Excel/PDF/JSON dışa aktarma ve PDF olarak yüklenen CV için ATS puanı ile Gemini destekli geri bildirim var.

<img src="docs/media/divider.svg" width="100%" alt="">

## Development

```sh
npm install
npm run dev      # http://localhost:5173
npm run build
```

```
src/pages/        dashboard, applications, add / edit, CV, analytics, settings
src/components/   cards, kanban, filters, charts, modals
src/store/        zustand state
src/lib/          Firebase, export, ATS scoring
```

<div align="center">
<br>
<a href="https://github.com/kutluhangil"><img src="docs/media/signature.svg" width="100%" alt="Built by kutluhangil"></a>
<sub>Built during a job hunt, for the next one.</sub>
</div>
