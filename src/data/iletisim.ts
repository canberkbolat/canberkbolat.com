// İletişim bilgileri. Sitenin alt bilgisinde ve ana sayfadaki "İletişim" bölümünde gösterilir.
// Yeni bağlantı eklemek için aşağıdaki örnek satırlardan birinin başındaki // işaretlerini kaldır
// ve adresi yaz. Sıralama burada yazıldığı gibidir.

export const AD = 'Dr. Canberk BOLAT';
export const KURUM = 'Eskişehir Teknik Üniversitesi / Eskişehir Technical University';

export interface Baglanti {
  etiket: string; // Bağlantının türü, ör. "E-posta", "LinkedIn"
  metin: string;  // Sayfada görünen yazı
  adres: string;  // Tıklanınca gidilecek adres
}

export const ILETISIM: Baglanti[] = [
  { etiket: 'E-posta', metin: 'canberk_bolat@eskisehir.edu.tr', adres: 'mailto:canberk_bolat@eskisehir.edu.tr' },
  // { etiket: 'LinkedIn', metin: 'linkedin.com/in/...', adres: 'https://www.linkedin.com/in/...' },
  // { etiket: 'ORCID', metin: '0000-0000-0000-0000', adres: 'https://orcid.org/0000-0000-0000-0000' },
  // { etiket: 'Akademik sayfa', metin: 'akademik.eskisehir.edu.tr/...', adres: 'https://...' },
];
