import { getCollection } from 'astro:content';

/** お知らせを日付の新しい順で取得（limit 指定で件数を絞る） */
export async function getSortedNews(limit?: number) {
  const items = (await getCollection('news')).sort(
    (a, b) => b.data.date.getTime() - a.data.date.getTime(),
  );
  return limit ? items.slice(0, limit) : items;
}

const parts = (date: Date) => {
  const f = new Intl.DateTimeFormat('ja-JP', {
    timeZone: 'Asia/Tokyo',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const get = (t: string) => f.find((p) => p.type === t)?.value ?? '';
  return { y: get('year'), m: get('month'), d: get('day') };
};

/** 2026.12.01 形式（日本時間） */
export function formatDate(date: Date) {
  const { y, m, d } = parts(date);
  return `${y}.${m}.${d}`;
}

/** <time datetime> 用の YYYY-MM-DD（日本時間） */
export function isoDate(date: Date) {
  const { y, m, d } = parts(date);
  return `${y}-${m}-${d}`;
}
