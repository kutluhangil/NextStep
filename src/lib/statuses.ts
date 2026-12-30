/** The ten application stages, stored in Turkish. */
export const STATUSES = [
    { tr: 'Süreçte', en: 'In progress' },
    { tr: 'Görüşme Bekleniyor', en: 'Awaiting call' },
    { tr: 'Teknik Mülakat', en: 'Technical interview' },
    { tr: 'İK Mülakatı', en: 'HR interview' },
    { tr: 'Vaka / Ödev', en: 'Case study' },
    { tr: 'Teklif Alındı', en: 'Offer received' },
    { tr: 'Olumlu', en: 'Positive' },
    { tr: 'Reddedildi', en: 'Rejected' },
    { tr: 'İptal', en: 'Cancelled' },
    { tr: 'Yanıt Yok', en: 'No reply' },
] as const;
