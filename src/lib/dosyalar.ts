import fs from 'node:fs';

export interface Dosya {
  ad: string;
  url: string;
  boyut: string;
  tur: string;
}

// public/<kok>/<klasor>/ içindeki dosyaları listeler (gizli dosyalar hariç).
// Görünen ad dosya adından gelir: alt çizgi boşluğa çevrilir.
export function dosyalariListele(kok: string, klasor: string): Dosya[] {
  const dir = `public/${kok}/${klasor}`;
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => !f.startsWith('.') && fs.statSync(`${dir}/${f}`).isFile())
    .sort((a, b) => a.localeCompare(b, 'tr'))
    .map((f) => {
      const bayt = fs.statSync(`${dir}/${f}`).size;
      const boyut =
        bayt >= 1024 * 1024
          ? `${(bayt / 1024 / 1024).toFixed(1).replace('.', ',')} MB`
          : `${Math.max(1, Math.round(bayt / 1024))} KB`;
      const nokta = f.lastIndexOf('.');
      return {
        ad: (nokta > 0 ? f.slice(0, nokta) : f).replace(/_+/g, ' '),
        url: `/${kok}/${klasor}/${encodeURIComponent(f)}`,
        boyut,
        tur: nokta > 0 ? f.slice(nokta + 1).toUpperCase() : 'Dosya',
      };
    });
}
