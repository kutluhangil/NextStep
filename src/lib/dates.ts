/** Local calendar day as YYYY-MM-DD. toISOString() is UTC and is a day behind after midnight in Türkiye. */
export function localDay(date = new Date()) {
    const pad = (n: number) => String(n).padStart(2, '0');
    return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
