// Derlemeden sonra çalışır: dist/ içindeki kilitli alanları şifreler.
// Şifre KURS_SIFRE ortam değişkeninden okunur. Şifre yoksa içerik yayınlanmaz
// (yerine "yapılandırılmadı" mesajı konur), yani içerik hiçbir zaman açık hâlde çıkmaz.
import fs from 'node:fs';
import path from 'node:path';
import { webcrypto as crypto } from 'node:crypto';

const DIST = 'dist';
const ITER = 250000;
const sifre = (process.env.KURS_SIFRE || '').trim();
// true iken şifre sorulmaz, "Sayfayı aç" her durumda sayfayı açar (içerik şifrelenmeden yayınlanır).
const GECICI_SIFRESIZ = false;

const BASLA = '<span hidden data-kilit-basla></span>';
const BITIR = '<span hidden data-kilit-bitir></span>';
const b64 = (buf) => Buffer.from(buf).toString('base64');

async function sifrele(metin, parola) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const anahtarMalzemesi = await crypto.subtle.importKey('raw', new TextEncoder().encode(parola), 'PBKDF2', false, ['deriveKey']);
  const anahtar = await crypto.subtle.deriveKey(
    { name: 'PBKDF2', salt, iterations: ITER, hash: 'SHA-256' },
    anahtarMalzemesi,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt'],
  );
  const ct = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, anahtar, new TextEncoder().encode(metin));
  return { v: 1, iter: ITER, salt: b64(salt), iv: b64(iv), ct: b64(ct) };
}

const FORM = `
<div class="kilit-kapi">
  <svg class="kilit-ikon" viewBox="0 0 24 24" aria-hidden="true"><rect x="4.5" y="10.5" width="15" height="10" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
  <h2>Bu sayfa kursiyerlere özel</h2>
  <p>Bu içeriği görmek için kursta verilen şifreyi gir.</p>
  <form class="kilit-form" novalidate>
    <label for="kilit-sifre">Şifre</label>
    <div class="kilit-satir">
      <div class="kilit-girdi">
        <input id="kilit-sifre" name="sifre" type="password" autocomplete="current-password" autocapitalize="off" autocorrect="off" spellcheck="false" required />
        <button type="button" class="kilit-goster" aria-label="Şifreyi göster (basılı tut)" title="Şifreyi görmek için basılı tut">
          <svg class="goz-acik" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
          <svg class="goz-kapali" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="12" r="3" fill="currentColor"/></svg>
        </button>
      </div>
      <button type="submit">Sayfayı aç</button>
    </div>
    <label class="kilit-hatirla"><input type="checkbox" name="hatirla" /> Şifreyi hatırla</label>
    <p class="kilit-hata" role="alert" hidden></p>
  </form>
</div>`;

const YAPILANDIRILMADI = `
<div class="kilit-kapi">
  <h2>Bu sayfa kursiyerlere özel</h2>
  <p>Sayfa şu an hazırlanıyor. Lütfen daha sonra tekrar dene.</p>
</div>`;

const COZUCU = `
<script>
(() => {
  const kutular = document.querySelectorAll('[data-kilit]');
  const b = (s) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
  async function coz(veri, parola) {
    const m = await crypto.subtle.importKey('raw', new TextEncoder().encode(parola), 'PBKDF2', false, ['deriveKey']);
    const k = await crypto.subtle.deriveKey({ name: 'PBKDF2', salt: b(veri.salt), iterations: veri.iter, hash: 'SHA-256' }, m, { name: 'AES-GCM', length: 256 }, false, ['decrypt']);
    const acik = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b(veri.iv) }, k, b(veri.ct));
    return new TextDecoder().decode(acik);
  }
  // Göz düğmesi: şifre yalnızca düğme basılı tutulurken görünür.
  function gozBagla(kutu) {
    const goz = kutu.querySelector('.kilit-goster');
    const alan = kutu.querySelector('#kilit-sifre');
    if (!goz || !alan) return;
    const goster = () => { alan.type = 'text'; goz.classList.add('basili'); };
    const gizle = () => { alan.type = 'password'; goz.classList.remove('basili'); };
    goz.addEventListener('pointerdown', (e) => { e.preventDefault(); goz.setPointerCapture?.(e.pointerId); goster(); });
    ['pointerup', 'pointercancel', 'lostpointercapture', 'blur'].forEach((t) => goz.addEventListener(t, gizle));
    goz.addEventListener('keydown', (e) => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); goster(); } });
    goz.addEventListener('keyup', gizle);
    goz.addEventListener('contextmenu', (e) => e.preventDefault());
    goz.addEventListener('click', (e) => e.preventDefault());
    window.addEventListener('blur', gizle);
  }
  kutular.forEach((kutu) => {
    gozBagla(kutu);
    const id = 'kilit:' + kutu.dataset.kilit;
    const acikIcerik = kutu.querySelector('template[data-kilit-acik]');
    if (acikIcerik) {
      kutu.querySelector('.kilit-form').addEventListener('submit', (e) => {
        e.preventDefault();
        kutu.innerHTML = acikIcerik.innerHTML;
        kutu.classList.add('acik');
      });
      return;
    }
    const veriEl = kutu.querySelector('script[type="application/json"]');
    if (!veriEl) return;
    const veri = JSON.parse(veriEl.textContent);
    const form = kutu.querySelector('.kilit-form');
    const hata = kutu.querySelector('.kilit-hata');
    const girdi = kutu.querySelector('#kilit-sifre');
    const hatirlaKutu = kutu.querySelector('input[name="hatirla"]');
    const dugme = kutu.querySelector('button[type="submit"]');
    const ac = async (parola) => {
      const html = await coz(veri, parola);
      try {
        if (hatirlaKutu.checked) localStorage.setItem(id, parola);
        else localStorage.removeItem(id);
      } catch (e) {}
      // Aynı sekmede açılan diğer kilitli sayfalar (ör. ders notları) şifreyi tekrar sormasın.
      try { sessionStorage.setItem(id, parola); } catch (e) {}
      kutu.innerHTML = html;
      kutu.classList.add('acik');
    };
    // Bu oturumda (aynı sekmede) şifre zaten girildiyse sayfa doğrudan açılır.
    let oturum = null;
    try { oturum = sessionStorage.getItem(id); } catch (e) {}
    if (oturum) {
      coz(veri, oturum).then((html) => { kutu.innerHTML = html; kutu.classList.add('acik'); })
        .catch(() => { try { sessionStorage.removeItem(id); } catch (e) {} });
    }
    // Kayıtlı şifre varsa sadece alana yazılır; sayfa yine "Sayfayı aç" ile açılır.
    let kayitli = null;
    try { kayitli = localStorage.getItem(id); } catch (e) {}
    if (kayitli) { girdi.value = kayitli; hatirlaKutu.checked = true; }
    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      hata.hidden = true;
      if (!girdi.value) { hata.textContent = 'Şifreyi yaz.'; hata.hidden = false; return; }
      if (!window.crypto || !crypto.subtle) {
        hata.textContent = 'Bu sayfa yalnızca güvenli bağlantıda (https://) açılabiliyor. Adresi https://canberkbolat.com olarak yazıp tekrar dene.';
        hata.hidden = false; return;
      }
      dugme.disabled = true; dugme.textContent = 'Açılıyor…';
      try { await ac(girdi.value.trim()); }
      catch (err) {
        hata.textContent = 'Şifre yanlış. Kursta verilen şifreyi kontrol et.';
        hata.hidden = false; dugme.disabled = false; dugme.textContent = 'Sayfayı aç';
        girdi.select();
      }
    });
  });
})();
</script>`;

function htmlDosyalari(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? htmlDosyalari(p) : e.name.endsWith('.html') ? [p] : [];
  });
}

let sayi = 0;
for (const dosya of htmlDosyalari(DIST)) {
  let html = fs.readFileSync(dosya, 'utf8');
  if (!html.includes(BASLA)) continue;
  while (html.includes(BASLA)) {
    const a = html.indexOf(BASLA);
    const z = html.indexOf(BITIR, a);
    if (z < 0) throw new Error(`${dosya}: kilit bitiş işareti bulunamadı`);
    const icerik = html.slice(a + BASLA.length, z);
    let yerine;
    if (GECICI_SIFRESIZ) {
      yerine = FORM + `<template data-kilit-acik>${icerik}</template>`;
    } else if (sifre) {
      const veri = await sifrele(icerik, sifre);
      yerine = FORM + `<script type="application/json">${JSON.stringify(veri)}</script>`;
    } else {
      yerine = YAPILANDIRILMADI;
    }
    html = html.slice(0, a) + yerine + html.slice(z + BITIR.length);
    sayi++;
  }
  if (sifre || GECICI_SIFRESIZ) html = html.replace('</body>', `${COZUCU}</body>`);
  fs.writeFileSync(dosya, html);
}

if (GECICI_SIFRESIZ) {
  console.warn(`[kilitle] GEÇİCİ: şifre kontrolü kapalı, ${sayi} alan şifresiz yayınlandı.`);
} else if (sayi > 0 && !sifre) {
  console.warn(`[kilitle] UYARI: KURS_SIFRE tanımlı değil. ${sayi} kilitli alan yayınlanmadı.`);
} else {
  console.log(`[kilitle] ${sayi} kilitli alan şifrelendi.`);
}
