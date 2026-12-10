import { getCollection } from 'astro:content';

export const TUR_ADI = { yazi: 'Yazı', dokuman: 'Doküman', video: 'Video' } as const;
export const TUR_COGUL = { yazi: 'Yazılar', dokuman: 'Dokümanlar', video: 'Videolar' } as const;

export async function paylasimlariGetir() {
  const hepsi = await getCollection('paylasimlar', ({ data }) => !data.taslak);
  return hepsi.sort((a, b) => b.data.tarih.getTime() - a.data.tarih.getTime());
}

export const tarihYaz = (d: Date) =>
  d.toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Istanbul' });

// YouTube bağlantısını gömülebilir adrese çevirir (youtu.be/ID, youtube.com/watch?v=ID, /shorts/ID).
export function youtubeGom(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/);
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}` : null;
}
