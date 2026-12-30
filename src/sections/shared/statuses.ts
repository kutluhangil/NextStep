/** The ten application stages the product ships with. */
export const STATUSES = [
    { tr: 'Süreçte', en: 'In progress', color: '#2d7ff9' },
    { tr: 'Görüşme Bekleniyor', en: 'Awaiting call', color: '#f4b400' },
    { tr: 'İK Mülakatı', en: 'HR interview', color: '#ff6bd6' },
    { tr: 'Teknik Mülakat', en: 'Technical interview', color: '#9b6bff' },
    { tr: 'Vaka / Ödev', en: 'Case study', color: '#ff7a2f' },
    { tr: 'Teklif Alındı', en: 'Offer received', color: '#00c950' },
    { tr: 'Olumlu', en: 'Positive', color: '#00ddb3' },
    { tr: 'Reddedildi', en: 'Rejected', color: '#fb2c36' },
    { tr: 'İptal', en: 'Cancelled', color: '#71717a' },
    { tr: 'Yanıt Yok', en: 'No reply', color: '#a1a1aa' },
] as const;
