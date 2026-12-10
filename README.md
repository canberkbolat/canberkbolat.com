# canberkbolat.com

Astro ile yazılmış kişisel site. `main` dalına yapılan her değişiklik GitHub Actions ile otomatik olarak yayınlanır.

## Duyuru eklemek

1. GitHub'da `src/content/duyurular/` altında ilgili klasöre gir:
   - `structural-analysis-1-practice/`
   - `imo-2026-aralik-sap2000/`
2. **Add file → Create new file** de. Dosya adı örneği: `2026-12-15-vize-tarihi.md`
3. İçeriği şu şekilde yaz:

```md
---
baslik: Vize tarihi açıklandı
tarih: 2026-12-15
onemli: true
---

Vize sınavı 20 Aralık Cumartesi saat 10:00'da yapılacaktır.
```

`onemli: true` satırı isteğe bağlıdır; duyuruyu turuncu ile vurgular.

4. **Commit changes** de. Birkaç dakika içinde sitede görünür.

## Bilgisayarda çalıştırmak (isteğe bağlı)

```
npm install
npm run dev
```

## İMO logosu

Logoyu `public/img/` klasörüne `imo-logo.png` ya da `imo-logo.svg` adıyla koyduğunda, kurs sayfasının başlığında otomatik olarak görünür.

## Yönetmelik eklemek

PDF dosyasını ilgili klasöre yükle; sayfanın sağ sütunundaki Yönetmelikler bölümünde otomatik listelenir:

- Ders: `public/yonetmelikler/structural-analysis-1-practice/`
- Kurs: `public/yonetmelikler/imo-2026-aralik-sap2000/`

Listede görünen ad dosya adından gelir; alt çizgi boşluğa çevrilir: `TS_EN_206-1.pdf` → "TS EN 206-1".
GitHub'da klasöre girip **Add file → Upload files** ile PDF'i sürükleyip bırakman yeterli.

## Dersten önce indirilecek dosyalar

Dosyaları `public/dosyalar/structural-analysis-1-practice/` klasörüne yükle; ders sayfasının sağ sütununda listelenir.

## Ödev eklemek

`src/content/odevler/structural-analysis-1-practice/` klasörüne yeni bir dosya ekle (ör. `odev-4.md`):

```md
---
baslik: Assignment 4
sira: 4
indirme_linki: https://...
yukleme_linki: https://...
son_teslim: 2026-12-30T23:59
---

Dear students, ...
```

`son_teslim` isteğe bağlıdır. En yüksek sıra numaralı ödev en üstte görünür.

## İletişim bilgileri

Ad, kurum ve iletişim bağlantıları `src/data/iletisim.ts` dosyasında. Bağlantılar sitenin alt bilgisinde ve ana sayfadaki İletişim bölümünde görünür.
LinkedIn, ORCID ya da akademik sayfa eklemek için dosyadaki örnek satırın başındaki `//` işaretlerini kaldırıp adresi yaz.

## Kurs sayfası şifresi

Kurs sayfasının içeriği (duyurular ve kurs dosyaları) şifreli yayınlanır. Şifre kodda değil, GitHub'da saklanır:
**Settings → Secrets and variables → Actions → `KURS_SIFRE`**.

Şifreyi değiştirmek için bu secret'ı güncelle, sonra **Actions → Siteyi yayınla → Run workflow** ile siteyi yeniden yayınla.
Secret tanımlı değilse içerik hiç yayınlanmaz; sayfada "hazırlanıyor" mesajı görünür.

Not: Repo herkese açık olduğu için `src/content/duyurular/imo-2026-aralik-sap2000/` altındaki duyuru metinleri GitHub'da okunabilir.
Kursiyerlere özel dosyaları repoya değil, şifreli bağlantıyla paylaşılan bir yere koy.
