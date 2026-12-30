/* Reads the job posting on the current page and returns a NextStep link with the form filled in.
   Runs only when the user clicks: as the extension button, or as the bookmark built in Settings. */
(() => {
  const APP = 'https://nextstep.kutluhangil.dev/add';
  const host = location.hostname.replace(/^www\./, '');
  const line = (value) => String(value ?? '').replace(/\s+/g, ' ').trim();
  const find = (...selectors) => {
    for (const selector of selectors) {
      const text = line(document.querySelector(selector)?.innerText);
      if (text) return text;
    }
    return '';
  };
  const decode = (text) => text.replace(/&(#x?[0-9a-f]+|[a-z]+);/gi, (all, code) => {
    if (code[0] === '#') return String.fromCodePoint(Number(code[1] === 'x' ? `0x${code.slice(2)}` : code.slice(1)) || 32);
    return { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' }[code.toLowerCase()] ?? all;
  });
  const plain = (html) => decode(decode(String(html ?? '')).replace(/<(br|\/p|\/li|\/h\d|\/div)[^>]*>/gi, '\n').replace(/<[^>]+>/g, ' '))
    .replace(/[^\S\n]+/g, ' ').replace(/\s*\n\s*/g, '\n').trim();

  const postings = [...document.querySelectorAll('script[type="application/ld+json"]')].flatMap((script) => {
    try {
      const data = JSON.parse(script.textContent);
      return [data].flat().flatMap((item) => item?.['@graph'] ?? item);
    } catch {
      return [];
    }
  }).filter((item) => [item?.['@type']].flat().includes('JobPosting'));
  const posting = postings[0] ?? {};
  const place = [posting.jobLocation].flat()[0]?.address;

  const boards = [
    ['linkedin.com', 'LinkedIn'], ['kariyer.net', 'Kariyer.net'], ['indeed.com', 'Indeed'], ['glassdoor.com', 'Glassdoor'],
    ['wellfound.com', 'Wellfound'], ['secretcv.com', 'Secretcv'], ['yenibiris.com', 'Yenibiris'], ['eleman.net', 'Eleman.net'],
    ['youthall.com', 'Youthall'], ['techcareer.net', 'Techcareer'], ['remoteok.com', 'Remote OK'], ['weworkremotely.com', 'We Work Remotely'],
  ];
  const platform = boards.find(([domain]) => host === domain || host.endsWith(`.${domain}`))?.[1] ?? 'Şirket Sitesi';

  /* Without structured data, headings and the page title are the most stable sources. */
  const heading = String(document.querySelector('h1')?.innerText ?? '').split('\n').map(line).filter(Boolean);
  const titleParts = document.title.replace(/^\(\d+\)\s*/, '').split(' | ').map(line);
  const onLinkedIn = platform === 'LinkedIn';
  const linkedInTitle = onLinkedIn && titleParts.length >= 3 ? titleParts : [];
  const jobId = new URLSearchParams(location.search).get('currentJobId');

  const job = {
    companyName: line(posting.hiringOrganization?.name ?? (typeof posting.hiringOrganization === 'string' ? posting.hiringOrganization : ''))
      || find('.job-details-jobs-unified-top-card__company-name', '.topcard__org-name-link', '[data-testid="inlineHeader-companyName"]')
      || linkedInTitle[1]
      || (platform === 'Kariyer.net' ? heading[1] : '')
      || (platform === 'Şirket Sitesi' ? line(document.querySelector('meta[property="og:site_name"]')?.content) || (document.title.match(/ at (.+)$/)?.[1] ?? '') : ''),
    position: line(posting.title && plain(posting.title))
      || find('.job-details-jobs-unified-top-card__job-title', '.top-card-layout__title', '[data-testid="jobsearch-JobInfoHeader-title"]')
      || linkedInTitle[0]
      || (onLinkedIn ? '' : heading[0] ?? ''),
    city: line(place?.addressLocality ?? place?.addressRegion),
    workType: posting.jobLocationType === 'TELECOMMUTE' ? 'Uzaktan' : '',
    platform,
    jobLink: onLinkedIn && jobId ? `https://www.linkedin.com/jobs/view/${jobId}/` : location.origin + location.pathname + (platform === 'Indeed' ? location.search : ''),
    jobText: [
      String(getSelection() ?? '').trim(),
      plain(posting.description),
      ...['#job-details', '[data-testid="expandable-text-box"]', '.show-more-less-html__markup', '#jobDescriptionText', '.job-detail-content', '.job__description', 'main', 'body']
        .map((selector) => String(document.querySelector(selector)?.innerText ?? '').trim()),
    ].find((text) => text.length > 80)?.slice(0, 6000) ?? '',
  };
  return `${APP}#ilan=${encodeURIComponent(JSON.stringify(job))}`;
})();
