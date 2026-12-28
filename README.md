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
`tarih_goster: false` eklenirse duyurunun tarihi sitede görünmez.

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

Kurs için de aynısı geçerli: `public/dosyalar/imo-2026-aralik-sap2000/` klasörüne konan dosyalar kurs sayfasındaki "Kurs dosyaları" bölümünde listelenir.
Kursta dersten önce indirilecek dosyalar `public/dosyalar/imo-2026-aralik-sap2000/dersten-once/` klasörüne konur; aynı bölümde ayrı başlıkla listelenir.
Not: Kurs sayfası şifreli olsa da bu klasördeki dosyalar repo ve doğrudan bağlantı üzerinden herkese açıktır.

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

## Paylaşım eklemek (yazı, doküman, video)

Paylaşımlar sayfasında herkese açık yazılar, dokümanlar ve videolar listelenir. En yenileri ana sayfada da görünür.
GitHub'da `src/content/paylasimlar/` klasörüne girip **Add file → Create new file** ile yeni bir `.md` dosyası oluştur.
Dosya adı sayfanın adresi olur: `ornek-yazi.md` → `canberkbolat.com/paylasimlar/ornek-yazi/`.

**Yazı:**

~~~md
---
baslik: SAP2000'de kesit tanımlama
ozet: Listede görünecek bir-iki cümlelik açıklama.
tur: yazi
tarih: 2026-12-15
etiketler: [SAP2000]
---

## İlk başlık

Metin buraya. Kod için üç ters tırnak kullan:

```python
print("merhaba")
```
~~~

**Doküman (PDF):** PDF'i `public/paylasimlar/` klasörüne yükle, sonra:

```md
---
baslik: Betonarme formül kâğıdı
ozet: Sınavda kullanılabilecek formüller.
tur: dokuman
tarih: 2026-12-15
dosya: /paylasimlar/formul-kagidi.pdf
---

İsteğe bağlı açıklama metni.
```

**Video (YouTube):**

```md
---
baslik: SAP2000'e giriş videosu
ozet: Programın arayüzü ve ilk model.
tur: video
tarih: 2026-12-15
video: https://www.youtube.com/watch?v=XXXXXXXXXXX
---

İsteğe bağlı açıklama metni.
```

İsteğe bağlı alanlar: `yazarlar` (liste), `etiketler` (liste), `taslak: true` (sitede gösterme).
Yazıda üç veya daha fazla `##` başlığı varsa sağda otomatik İçindekiler çıkar.

## İletişim bilgileri

Ad, kurum ve iletişim bağlantıları `src/data/iletisim.ts` dosyasında. Bağlantılar sitenin alt bilgisinde (siyah şerit) görünür.
LinkedIn, ORCID ya da akademik sayfa eklemek için dosyadaki örnek satırın başındaki `//` işaretlerini kaldırıp adresi yaz.

## Kurs sayfası şifresi

Kurs sayfasının içeriği (duyurular ve kurs dosyaları) şifreli yayınlanır. Şifre kodda değil, GitHub'da saklanır:
**Settings → Secrets and variables → Actions → `KURS_SIFRE`**.

Şifreyi değiştirmek için bu secret'ı güncelle, sonra **Actions → Siteyi yayınla → Run workflow** ile siteyi yeniden yayınla.
Secret tanımlı değilse içerik hiç yayınlanmaz; sayfada "hazırlanıyor" mesajı görünür.

Not: Repo herkese açık olduğu için `src/content/duyurular/imo-2026-aralik-sap2000/` altındaki duyuru metinleri GitHub'da okunabilir.
Kursiyerlere özel dosyaları repoya değil, şifreli bağlantıyla paylaşılan bir yere koy.

## Kartvizit karekodu sayfası

Kartvizitin arkasındaki karekod `canberkbolat.com/kartvizit` adresini açar. Sayfa iki seçenek sunar: **Rehbere ekle** (telefon ve e-postayı kişilere kaydeder) ve **Web sitesine git**.

- Sayfa: `public/kartvizit/index.html`
- Rehber kartı: `public/kartvizit/Canberk_Bolat.vcf`

Telefon numarası veya e-posta değişirse `.vcf` dosyasını güncelle. Bu adresi silme ya da taşıma: basılı kartvizitlerdeki karekod buraya bakıyor.

## İklim (çocuklar için konuşan maskot)

Sayfa: `canberkbolat.com/iklim/`. Sitede bu sayfaya bağlantı yoktur ve arama motorlarına kapalıdır (`noindex`).

- `public/iklim/`: sayfa ve hazır ses kayıtları. Hazır sorular `index.html` içindeki "Buradan düzenleyebilirsiniz" bölümündedir.
- `public/iklim/ayar.json`: yapay zekâ sunucusunun adresi. Boşsa yalnızca hazır sorular çalışır.
- `iklim-sunucu/`: Cloudflare Workers üzerinde çalışan ücretsiz yapay zekâ bağlantısı. GitHub Pages'te değil, Cloudflare'de yayınlanır.

Sunucuyu ilk kez bağlamak:

1. dash.cloudflare.com → **Workers & Pages** → **Create application** → **GitHub** → bu repo.
2. Proje adı `iklim`, kök dizin (root directory) `iklim-sunucu`, deploy komutu `npx wrangler deploy`.
3. Çıkan `https://iklim.….workers.dev` adresini `public/iklim/ayar.json` içine yaz.

Ses: Worker'da `SES_ANAHTAR` ve `SES_BOLGE` secret'ları varsa her şeyi Azure (Emel) okur; sabit konuşmalar bir kez okutulup Cloudflare KV'de saklanır. Yoksa Ses 2 kullanılır: sabit metinler `public/iklim/ses/` kayıtlarından, canlı cevaplar `ses2.js` ile (ilk kullanımda yaklaşık 160 MB iner). Anahtarı repoya yazma; repo herkese açıktır. Azure'a yalnızca İklim'in söyleyeceği metin gider, çocuğun sesi gitmez.

Sesin inceliği: `iklim-sunucu/src/worker.js` içindeki `SES` ayarı. Sabit metinler `iklim-sunucu/src/metinler.js` içinde de bulunur; sayfadakiyle aynı olmalıdır.

`index.html` içindeki bir metin değişirse eski kaydı kullanılmaz; yeni metni, sunucu bağlıysa canlı Ses 2 okur.
