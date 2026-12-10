---
baslik: Python Notları
ozet: Değişkenler, döngüler, listeler, fonksiyonlar, dosya işlemleri, sözlükler ve NumPy'a giriş.
tur: yazi
tarih: 2026-12-10
yazarlar:
  - Prof. Dr. Hakan Ahmet NEFESLİOĞLU
  - Araş. Gör. Dr. Canberk BOLAT
etiketler: [Python, NumPy, Ders notu]
---

<div class="not-kutu">

**Not:** Bu yazı, Prof. Dr. Hakan Ahmet NEFESLİOĞLU tarafından yürütülen *Yer Bilimleri için Python ile Veri Bilimine Giriş* dersi kapsamında alınan notların derlenmesiyle oluşturulmuştur.

</div>

## Değerler ve Tipleri

Python'da veri tipleri bir karakter, bir tamsayı veya bir cümle olabilir.

\*Python'da tırnak (") içerisinde verilen herşey cümle olarak değerlenir.

Değerlerin hangi türde olduğuna `type()` fonksiyonu ile karar verilir. Aşağıda farklı veri tipinde değerlenen a parametresi örnekleri verilmiştir.

🌟Pyton'da bir parametreye bir değer atamak için (=) eşittir ifadesi kullanılır. Aşağıdaki kodlarda a parametresine değer atamak için (=) ifadesinin kullanıldığı da görülmektedir.

int → integer (tamsayı)  
float → ondalık sayı  
str → string (cümle)

```python
a=1
type(a)
Out[]: int

a="1"
type(a)
Out[]: str

a="canberk"
type(a)
Out[]: str

a=1.5
type(a)
Out[]: float

a="1.5"
type(a)
Out[]: str

a=4/2
a
Out[]: 2.0
type(a)
Out[]: float
```

Python'da veri tiplerini değiştirmek için aşağıdaki fonksiyonnlar kullanılmaktadır.

a parametresine bir integer değer atayalım;

```python
a=2
type(a)
Out[]: int
```

a parametresinin veri tipini cümle veri tipine dönüştürmek için str fonksiyonu kullanılır. Örneği aşağıda verilmiştir. 

```python
a=str(a)
a
Out[]: '2'
type(a)
Out[]: str
```

Yukarıdaki örnekte str(a) ifadesi, a parametresine (=) işleci ile atanmıştır. Böyle bir atama işlemi yapılmadan yani a parametresinin veri tipini kalıcı olarak değiştirmeden sadece ilgili fonksyonda kullanılmak istenilen veri tipini sadece ilgili fonksiyonda kullanmak üzere bir tip dönüşümü de yapılabilir. Bunun bir örneği aşağıda verilmiştir. Aşağıdaki kodda 4 nolu satırda (In [4]) a parametresi integer veri tipine dönüştürülerek kullanılmıştır fakat 6 nolu satırda (In [6]) da görüldüğü gibi a parametresinin veri tipi halâ string'dir.

```python
In [1]: a="3"

In [2]: type(a)
Out[2]: str

In [3]: b=4

In [4]: c=b+int(a)

In [5]: c
Out[5]: 7

In [6]: type(a)
Out[6]: str
```

a parametresini float veri tipine dönüştürmek için float() fonksiyonu kullanılır. Örneği yanda verilmiştir.

```python
a=3
float(a)
Out[]: 3.0
```

## Açıklama Satırları

Pythonda açıklama satırları # işareti ile başlar. başına # işareti konulan satırın tamamı ya da başına # işareti konulan komut bloğunun tamamı açıklama cümlesine dönüşür. Örneği aşağıda verilmiştir.

```python
#Aşağıda tanımlanan kok_al fonksiyonu a sayısının b. dereceden kökünü alır.
def kok_al(a,b):
    c=a**(1/b)
    return c
```

Bir diğer açıklama cümlesi yazma yöntemi, (""") üç tırnak kullanımıdır. (""") ifadesi ile başlayan açıklama cümleleri yine  (""") ifadesi ile sonlandırılmalıdır. Örneği aşağıda verilmiştir.

✴️Spyder editöründe Ctrl+1 kısayolu ile seçili satırların başına # işareti eklenebilir.

```python
def kok_al(a,b):
    """a sayısının b. dereceden kökünü alır."""
    c=a**(1/b)
    return c
```

Yukarıdaki gibi fonksiyon içine yazılan açıklamalar, tanımlanan fonksiyon help() fonksiyonu ile çağrıldığında fonksiyon açıklaması olarak kullanıcıya gösterilir. Örneği aşağıda verilmiştir.r

```python
help(kok_al)
Help on function kok_al in module __main__:

kok_al(a, b)
    a sayısının b. dereceden kökünü alır.
```

## While Döngüsü

while döngüleri, while ifadesinin yanındaki ifade true döndürdüğü sürece devam eden döngülerdir. Aşağıda, örnek bir while döngüsü verilmiştir.

<div class="sutunlar">

<div class="sutun">

```python
i=0
while i<10:
    print(i)
    i=i+1
#Çıktı:
0
1
2
3
4
5
6
7
8
9
```

</div>

<div class="sutun">

Yandaki kodda ilk adımda i=0'dır. Döngünün her adımında i değeri 1 arttırılmaktadır. i\<10 koşulu true değerini verdiği sürece döngü devam etmiş ve 0'dan 9'a kadar i değerleri yazdırılmıştır. i=10 olduğunda i\<10 koşulu false değeri verdiği için döngüden çıkılmıştır.

</div>

</div>

`break` deyimi → while döngüsünde çıkmak için break deyimi kullanılabilir. Bunun bir örneği aşağıdaki kodda verilmiştir.

```python
i=1
while 1:
    print("Şimdi i sayısının 5 olup olmadığını kontrol edelim.")
    print("i="+str(i))
    if i==5:
        print("i sayısı 5'e eşittir.Döngü duracaktır")
        break
    print("i sayısı 5'e eşit değildir. Döngü devam edecektir.")
    i=i+1

#Çıktı:
Şimdi i sayısının 5 olup olmadığını kontrol edelim.
i=1
i sayısı 5'e eşit değildir. Döngü devam edecektir.
Şimdi i sayısının 5 olup olmadığını kontrol edelim.
i=2
i sayısı 5'e eşit değildir. Döngü devam edecektir.
Şimdi i sayısının 5 olup olmadığını kontrol edelim.
i=3
i sayısı 5'e eşit değildir. Döngü devam edecektir.
Şimdi i sayısının 5 olup olmadığını kontrol edelim.
i=4
i sayısı 5'e eşit değildir. Döngü devam edecektir.
Şimdi i sayısının 5 olup olmadığını kontrol edelim.
i=5
i sayısı 5'e eşittir.Döngü duracaktır
```

Bir while döngüsünün true değer döndürdüğü sürece döngüye devam etmesi beklenir. Yanda verilen while döngüsünde, while deyiminin yanında 1 yazması ve 1 değerinin her zaman true döndürmesi sebebiyle bu döngünün sonsuza kadar devam etmesi beklenebilir. Fakat i=5 koşulunun sağlanması durumunda gerçekleşecek ifadelere `break` deyimi yazıldığı için i=5 durumunda döngü sonlandırılmıştır.

`continue` deyimi → Döngünün çalışmayacağı özel durumlar varsa, bu özel durumlar için döngünün ilgili adımını atlar ve başa dönerek döngüye devam eder. Aşağıda örnek bir kod verilmiştir.

```python
print("cikmak icin [c] harfini girin")
while True:
    veri=input("karakoku alinacak bir sayi girin: ")
    if veri=="c":
        print("programramdan cikmak istediniz")
        break
    if int(veri)<0:
        print("karmasik simdilik hesaplayamiyorum")
        continue
    kok=int(veri)**(1/2)
    print("girmis oldugunuz sayinin karekoku: ", kok)
```

> Yukarıda, kullanıcı çıkış yapmak istemedği sürece sonsuza kadar devam edebilecek bir while döngüsü görmekteyiz. Kodun en başında "cikmak icin \[c\] harfini girin" yazdırılarak kullanıcıya döngüden nasıl çakacağı söylenmektedir. Sonrasında kullanıcıya şu mesaj yazılıyor; 

`else` deyimi → bir while döngüsünde döngü break deyimi ile bitirilmemişse, döngüyü devam ettirecek olan koşul artık sağlanmadığı için döngüden çıkılacaksa döngüden çıkarken yapılması istenilen işlemleri yazmak için kullanılır. While döngüsünde else deyimini kullanacağım bir oyun tasarlayalım.

Kullanıcıya bir matematiksel soru soralım ve cevap isteyelim. Kullanıcının cevap vermek için sadece 2 hakkı olsun. Doğru cevap verilirse "Tebrikler doğru cevap!" yazılısn ve döngüden çıkılsın. 2 kere yanlış cevap verilirse, "Cevap hakkınız bitmiştir mesajı verilip döngüden çıkılsın. İlgili kod aşağıda verilmiştir.

```python
i=1
while i<=2:
    cevap=int(input("4'ün karekökü nedir? Cevap vermek için sadece "+ str(3-i) +" hakkınız kaldı! \n"))
    if cevap==2:
        print("Tebrikler Doğru Cevap!")
        break
    print("Yanlış Cevap!")
    i=i+1
else:
    print("Cevap hakkınız bitmiştir.")
```

Yukarıdaki kodda, i≤2 ifadesi false döndürdüğü anda döngü sonlanacaktır. Döngü bu şekilde sonlandırılırken kullanıcıya `else` deyiminin altında ifade edilen "Cevap hakkınız bitmiştir." mesajı verilecektir.

## For Döngüsü

For döngüsü bir liste ya da bir dizi içerisinde dolaşır. Aşağıda, listede dönen basit for döngüleri ve çıktıları verilmiştir;

<div class="sutunlar">

<div class="sutun">

```python
liste=[2,4,6,8]
for i in liste:
    print(i)
2
4
6
8
```

</div>

<div class="sutun">

```python
liste=["a","b","e","f"]
for i in liste:
    print(i)
a
b
e
f
```

</div>

</div>

Bir for döngüsü 2 farklı parametreyi 2 farklı listede döndürebilir. Bu işlem için `zip` fonksiyonu kullanılır. Aşağıda bu tipte bir döngü verilmiştir.

```python
liste1=[1,2,3,4]
liste2=["a","b","c","d"]
for i,j in zip(liste1,liste2):
    print(i,":",j)
1 : a
2 : b
3 : c
4 : d
#yukarıdaki döngüde liste eleman sayıları farklı olsaydı min. eleman sayısına sahip olan listenin eleman sayısı kadar dönülecekti.
```

Bir for döngüsü bir dizide de dönebilir. Bir dizi range fonksiyonu ile ifade edilir.

<div class="sutunlar">

<div class="sutun">

```python
for i in range(5):
    print(i)
#Çıktı:
0
1
2
3
4
```

</div>

<div class="sutun">

Yanda görüldüğü gibi for döngüsü range(4) ile ifade edilen dizinin içinde dönmüştür ve dizinin her elemanı yazdırmıştır. Yandaki koddan da anlaşılacağı gibi range(4) ifadesi 0'dan başlayıp ardışık olarak ilerleyen ve 4'de biten bir sayı dizisini ifade etmektedir. Bu sayı dizisi, aşağıdaki gibi parantez içinde de ifade edilebilirdi.

```python
for i in (0,1,2,3,4):
    print(i)
```

</div>

</div>

`range` fonksiyonu → sayı dizisi üretir.

```python
range(x);
# x, serinin eleman sayıyını ifade eder. Seri, 0'dan başlar ve ardışık olarak sıralanan x adet elemandan oluşur. Aşağıda bir diziyi örneği döndürelim;
for i in range(5):
    print(i)
0
1
2
3
4

range(x,y);
# x, serinin başlangıç sayıyını; y serinin artık devam ettirilmeyeceği sayıyı ifade eder. Aşağıda örnek bir diziyi döndürelim;
for i in range(8,13):
    print(i)
8
9
10
11
12

range(x,y,z);
# x, serinin başlangıç sayıyını; y serinin artık devam ettirilmeyeceği sayıyı; z, serinin ilerleme adımını ifade eder. Aşağıda örnek bir diziyi döndürelim;
for i in range(2,14,3):
    print(i)
2
5
8
11
```

## Listeler

Pythonda bir liste; sayı, karakter ya da cümlelerden oluşabilir. Listeler köşeli parantez ile gösterilir. Aşağıda örnek bir liste verilmiştir.

```python
[1,2,5,"a","n","c",2,5,"canberk","bolat"]
```

Yukarıdaki listeyi bir değişkene atayalım;

```python
a=[1,2,5,"a","n","c",2,5,"canberk","bolat"]
```

Listenin elemanlarını çağırmak için aşağıdaki kod yapıları kullanılır.

```python
#Listenin 1. elemanını çağıralım (0 indisi 1. elemana karşılık gelir);
a[0]
Out[]:1
#Listenin 2. elemanını çağıralım;
a[1]
Out[]:2
#Listenin sondan 1. elemanını çağıralım;
a[-1]
Out[]:'bolat'
#Listenin sondan 2. elemanını çağıralım;
a[-2]
Out[]:'canberk'
```

Listeler `+` işleci ile birleştirilebilir;

```python
liste1=[1,2,3,4]
liste2=["a","b","c","d"]
liste3=liste1+liste2
liste3
Out[]:[1, 2, 3, 4, 'a', 'b', 'c', 'd']
```

`append` metodu → Bir listeye yeni bir eleman eklemek için append metodu kullanılır. liste1'e bir eleman ekleyelim;

<div class="sutunlar">

<div class="sutun">

```python
liste1=[1,2,3,4]
liste1.append(7)
liste1
Out[]:[1, 2, 3, 4, 7]
```

</div>

<div class="sutun">

```python
liste2=["a","b","c","d"]
liste2.append("f")
liste2
Out[]:['a', 'b', 'c', 'd', 'f']
```

</div>

</div>

`len` fonksiyonu → Bir listenin eleman sayısını çağırmak için len() fonksiyonu kullanılır;

```python
liste2=["a","b","c","d"]
len(liste2)
Out[]:4
```

`pop()` metodu → Bir listenin belirli bir elemanını indeks sayısı kullanarak silmek için kullanılır.  Örnekleri aşağıda verilmiştir.

```python
liste2=["a","b","c","d"]
liste2.pop(2)
Out[]:'c'
liste2
Out[]:['a', 'b', 'd']
#yularıda görüldüğü gibi liste2 listesinin 2 nolu elemanını ilgili listeden çıkarılmıştır. İndeksleme 0'dan başladığı için 2 nolu eleman 3. eleman olmaktadır.
```

🌟 pop metodu çıkarılan elemanı değer olarak döndürür.  Bu durum aşağıdaki kodlarda açıklanmaya çalışılmıştır.

```python
liste3=["a",1,"e",12]
a=liste3.pop(2)
a
Out[]: 'e'
#Yukarıda, liste3'den "e" elamanı çıkarılmış ve bu elemanın değeri a parametresine atanmıştır. Aşağıda, liste3'ten "e" elemanın çıkarıldığı görülmektedir.
liste3
['a', 1, 12]
```

🌟 pop metodu'na indis girilmezse son eleman silinir. Örneği aşağıda verilmiştir.

```python
liste2=["a","b","c","d"]
liste2.pop()
Out[]: 'd'
liste2
Out[]: ['a', 'b', 'c']
```

`remove()` metodu → Listedeki bir elemanı elemanın kendisini belirterek silmek için kullanılır. Örneği aşağıda verilmiştir.

```python
liste4=["q","w",2,3,"2",3]
liste4.remove("q")
liste4
Out[]: ['w', 2, 3, '2', 3]
#Yukarıda, "q" elamanı listeden çıkarılmıştır.

liste4
Out[]: ['w', 2, 3, '2', 3]
liste4.remove(3)
liste4
Out[]: ['w', 2, '2', 3]
#Yukarıda, İLK 3 elemanı listeden çıkarılmıştır.(***Eğer bir listede, bir elemandan 2 adet varsa ilk eleman listeden çıkarılır)

liste4
Out[]: ['w', 2, '2', 3]
liste4.remove("2")
liste4
Out[]: ['w', 2, 3]
#Yukarıda, çıkarılacak eleman "2" şeklinde tırnak içinde ifade edildiği için liste içindeki tırnak içinde yer alan string eleman listeden çıkarılmıştır. integer veri tipindeki 2 elemanı halâ listenin bir elemanıdır. Aşağıdaki kodda integer veri tipindeki 2 elemanı listeden çıkarılmıştır.
liste4
Out[]: ['w', 2, 3]
liste4.remove(2)
liste4
Out[]: ['w', 3]
```

Eğer silinmek istenilen eleman listede yoksa pyhton hata verir. Söz konusu hata aşağıdaki kodda görülmektedir.

```python
liste3
Out[]: ['a', 1, 12]
liste3.remove(11)
ValueError: list.remove(x): x not in list
```

`count()` fonksiyonu → Bir elemanın bir listede kaç tane bulunduğunu verir. Örneği aşağıda verilmiştir.

```python
a=["a","a","b","b","b",2,6,"3"]
a.count("b")
Out[]: 3
#Kod, a listesindeki "b" elemanı sayısını 3 olarak döndürdü.
```

`index()` fonksiyonu → Listedeki bir elemanın indeksini verir. Öğrneği aşağıdadır.

```python
a=["a","a","b","b","b",2,6,"3"]
a.index(2)
Out[]: 5

a.index("b")
Out[11]: 2
#Eğer listede 1'den fazla ilgili elemandan varsa, ilk elemanın indeksini verir.
```

`reverse()` metodu → Listeyi kalıcı olarak tersine çevirir. Örneği aşağıdadır.

```python
a=["a","a","b","b","b",2,6,"3"]
a.reverse()
a
Out[]: ['3', 6, 2, 'b', 'b', 'b', 'a', 'a']
```

`sort` metodu → Listeyi kalıcı olarak sıralar. Örneği aşağıdadır.

```python
b=[1,3,2,6,7,4,9,2,11]
b.sort()
b
Out[]: [1, 2, 2, 3, 4, 6, 7, 9, 11]

#Listede farklı veri tipinde elemanlar varsa sort() metodu çalışmaz. İlgili hata mesajı, aşağıdaki kodda görülmektedir.
a=['a', 'a', 'b', 'b', 'b', 2, 6, '3']
a.sort()
TypeError: '<' not supported between instances of 'int' and 'str'
```

`sorted` fonksiyonu → Listeyi geçici olarak sadece ilgili kod satırı için sıralar

```python
b=[1,3,2,6,7,4,9,2,11]
sorted(b)
Out[]: [1, 2, 2, 3, 4, 6, 7, 9, 11]
b
Out[]: [1, 3, 2, 6, 7, 4, 9, 2, 11]
#Yukarıdaki kodda görüldüğü gibi sorted() fonksiyonu b listesinin sıralı halini döndürmüştür fakat b listesinin kendisinde kalıcı bir değişiklik olmamıştır.
```

`insert()` metodu → listede herhangi bir yere yeni eleman ekler. Örneği aşağıdadır.

```python
a
Out[]: ['a', 'a', 'b', 'b', 'b', 2, 6, '3']
a.insert(2,"x")
a
Out[]: ['a', 'a', 'x', 'b', 'b', 'b', 2, 6, '3']
#Yukarıda "x" elemanı, a listesinin 2 indeksli elemanın önüne eklenmiştir.

a.insert(-1,"y")
a
Out[]: ['a', 'a', 'x', 'b', 'b', 'b', 2, 6, 'y', '3']
#Yukarıda "y" elemanı, a listesinin -1 indeksli elemanın ("3") önüne eklenmiştir.
```

`extend()` metodu → Başka bir listeyi ilgili listenin ucuna ekler.

```python
a
Out[]: ['a', 'a', 'x', 'b', 'b', 'b', 2, 6, 'y', '3']
b
Out[]: [1, 3, 2, 6, 7, 4, 9, 2, 11]
a.extend(b)
a
Out[]: ['a', 'a', 'x', 'b', 'b', 'b', 2, 6, 'y', '3', 1, 3, 2, 6, 7, 4, 9, 2, 11]

```

`enumerate` metodu → Bir listenin; elemanlarının ve bu elemanların index numaralarının yer aldığı tuple’lardan oluşan sayılabilir bir dizi oluşturur. Örneğin;

```python
a=['a', 'a', 'b', 'b', 'b', 2, 6, '3']
for i in enumerate(a):
    print(i)
##RUN:
(0, 'a')
(1, 'a')
(2, 'b')
(3, 'b')
(4, 'b')
(5, 2)
(6, 6)
(7, '3')
```

Bir formül ve for döngüsü ile liste üretmek;

```python
yeniliste=[<formül> for i in <liste ya da dizi>]
Yukarıdaki kod yapısında i parametresi in den sonra verilen liste ya da dizi içesinde döner ve her bir adımda for'dan önce verilen formül ile hesaplanan değer yenilisteye bir eleman olarak eklenir.
Örnek;
a=[1,2,3,4,5,6]
yeniliste=[i**2+1 for i in a]
yeniliste
Out[]: [2, 5, 10, 17, 26, 37]
```

Liste dilimleme işlemi aşağıdaki yöntemler ile yapılır.

```python
liste=["a","b","c","d","e","f","g","h"]

liste[x:y]
# x: dilimlemeye başlanacak olan elemanın indeksi.
# x yerine hiç bir şey yazılmaz ise dilimleme listenin ilk elemanından başlar.
# y: dilimlemenin durdurulacağı elemanın indeksi (Bu eleman istenen dilimde yer almaz.  Dilimin son elemanı, bu elemanın önündeki elemandır)
# y yerine hiç bir şey yazılmaz ise dilimin son elemanı listenin son elemanı olur.

liste[x:y:z]
# x ve y yukarıdaki tanımlar ile aynıdır.
# z: ilerleme adımını ifade eder.
```

<div class="sutunlar">

<div class="sutun">

```python
liste=["a","b","c","d","e","f","g","h"]
liste[1:3]
Out[]: ['b', 'c']
```

</div>

<div class="sutun">

```python
liste=["a","b","c","d","e","f","g","h"]
liste[3:6]
Out[]: ['d', 'e', 'f']
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

```python
liste=["a","b","c","d","e","f","g","h"]
liste[:4]
Out[]: ['a', 'b', 'c', 'd']
```

</div>

<div class="sutun">

```python
liste=["a","b","c","d","e","f","g","h"]
liste[5:]
Out[]: ['f', 'g', 'h']
```

</div>

</div>

```python
liste=["a","b","c","d","e","f","g","h"]
liste[:]
Out[]: ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h']
```

```python
liste=["a","b","c","d","e","f","g","h"]
liste[1:6:2]
Out[]: ['b', 'd', 'f']
```

**İç içe listeler;**

Bir listenin elemanları da bir liste olabilir. Örneği aşağıdadır.

```python
liste=[["eskisehir",222],["ankara",312],["istanbul_avrupa",212]]
```

<div class="sutunlar">

<div class="sutun">

```python
#listenin 0. elemanı;
liste[0]
Out[]: ['eskisehir', 222]
```

</div>

<div class="sutun">

```python
#listenin 2. elemanı;
liste[2]
Out[]: ['istanbul_avrupa', 212]
```

</div>

</div>

```python
#listenin 1. elemanının 0. elemanı;
liste[1][0]
Out[]: 'ankara'
```

```python
#listenin 2. elemanının 1. elemanı;
liste[2][1]
Out[]: 212
```

```python
#listenin 0. elemanının 0. elemanı;
liste[0][0]
Out[]: 'eskisehir'
```

## Python'da Matematiksel İşleçler

`+` → toplama yapar

```python
a=1+2
a
Out[]: 3
```

`-` → çıkarma yapar

```python
a=5-2
a
Out[]: 3
```

`*` → çarpma yapar

```python
a=2*3
a
Out[]: 6
```

`/` → bölme yapar

```python
a=8/3
a
Out[]: 2.6666666666666665
```

`//` → bölümün ondalık kısmını atar, sonucu tam sayı verir

```python
a=19//5
a
Out[]: 3
```

`%` → bölümün kalanını verir

```python
a=19%5
a
Out[]: 4
```

`**` → kuvvet alma işlemini yapar

```python
a=4**(1/2)
a
Out[]: 2.0
```

## Python'da Cümle İşleçleri

`+` → metinleri birleştirir

```python
a="can"+"berk"
a
Out[]: 'canberk'
```

`*` → cümleleri arka arkaya tekrarlayarak ekler

```python
a="estu"*2
a
Out[]: 'estuestu'
```

## Def Fonksiyonu ile Fonksiyon Tanımlama

<div class="sutunlar">

<div class="sutun">

`def `kodu, yeni bir fonksiyon tanımlamak için kullanılır →

</div>

<div class="sutun">

```python
def deneme(a,b):
    c=a+b
    return c

deneme(2,4)
Out[]: 6

deneme(2+3,1)
Out[]: 6
```

</div>

</div>

Yukarıda a ve b değerlerini fonksiyonda tanımlanan sıraya göre girmeliyiz fakat = işlecini kullanarak bunu değiştirebiliriz (Toplama işleminde fark etmeyecektir fakat bölme yada çıkarma işlemlerinde önemli bir husustur). Örnek;

```python
deneme(b=3,a=4)
Out[]: 7
```

def komutu ile oluşturduğumuz ön tanımlı fonksiyonlarda def komutunun içine yazdığımız açıklama satırları sonradan help komutu ile çağrılabilir.

```python
def deneme(a,b):
    """a ile b parametrelerini toplar"""
    c=a+b
    return c

help(deneme)
Help on function deneme in module __main__:

deneme(a, b)
    a ile b parametrelerini toplar
```

<div class="not-kutu">

def komutu ile oluşturulan fonksiyonlardaki değişkenler yereldir. Bu fonksiyon içinde tanımlanan parametreler fonksiyon dışına çağırılamaz. Bir fonksiyonun içine daha önce fonksiyon dışında tanımlanmış olan bir parametre çağırılabilir fakat çağırılan bu parametrede fonksiyon içinde bir değer değişikliği yapılmaz. Yapılabilmesi için parametre aşağıda gösterildiği gibi global fonksiyonu ile çağırılması gerekir. 

</div>

<div class="sutunlar">

<div class="sutun">

```python
a=10
def deneme3():
    global a
    a=20
    b=a+5
    return b

deneme3()
Out[]: 25
a
Out[]: 20
```

</div>

<div class="sutun">

Bu örnekte a parametresi fonksiyondan önce 10 değerini almıştır. Fonksiyonun içine `global` fonksiyonu ile çağırılmış ve parametrenin değeri 20 olmuştur. Fonksiyondan sonra tekrar a parametresi çağırıldığında değerinin 20 olduğu görülmektedir. Yani global a değeri fonksiyonun içinde değiştirilmiştir. `global` fonksiyonunu kullanmadan bu yapılamazdı.

</div>

</div>

Bir parametrenin başına \*(yıldız) konularsa bu parametre 1'den fazla değer alabilir. Örnek;

<div class="sutunlar">

<div class="sutun">

```python
def topla(*a):
    sonuc=sum(a)
    return sonuc
```

</div>

<div class="sutun">

```python
topla(2,3,4,5,6,7)
Out[]: 27
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Tanımladığımız fonksiyona varsayılan değer atayabiliriz. Örnek→

</div>

<div class="sutun">

```python
def kok_al(a,b=2):
    c=a**(1/b)
    return c
```

</div>

</div>

Yukarıdaki örnekte kok\_al fonksiyonu varsayılan olarak karekök alır. Fakat kullanıcı isterse alınan kökün derecesini değiştirebilir. Örnek;

```python
kok_al(27,b=3)
Out[]: 3.0
```

ya da

```python
kok_al(27,3)
Out[]: 3.0
```

<div class="sutunlar">

<div class="sutun">

`def `fonksiyonu ile bir fonksiyon tanımı yaparken daha önce tanımlanmış başka bir fonksiyon kullanılabilir. Örnek →

</div>

<div class="sutun">

```python
def toplama(a,b):
    c=a+b
    return c

def ortalama(a,b):
    d=toplama(a,b)
    return d/2

ortalama(2,4)
Out[]: 3.0
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`def `fonksiyonunda birden fazla değer dönüdürülebilir. Yandaki kodda cember fonsksiyonu sırasıyla cemberin çevresini ve alanını birlikte döndürmektedir.

</div>

<div class="sutun">

```python
def cember(x):
    c=2*3.14*x
    a=3.14*x**2
    return c,a

cember(3)
Out[]: (18.84, 28.26)
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sonrasında cember fonksiyonun çıktıları aynı anda 2 değişkene birden atanabilir. Örnek →

</div>

<div class="sutun">

```python
cember(3)
Out[]: (18.84, 28.26)
cevre,alan=cember(3)
cevre
Out[]: 18.84
alan
Out[]: 28.26
```

</div>

</div>

<div class="not-kutu">

`def` fonksiyonu ile fonksiyon tanımlarken, python, return deyiminin çalıştığı anda fonksiyondan çıkar.

</div>

## Print Fonksiyonu

```python
help(print)
Help on built-in function print in module builtins:

print(...)
    print(value, ..., sep=' ', end='\n', file=sys.stdout, flush=False)

    Prints the values to a stream, or to sys.stdout by default.
    Optional keyword arguments:
    file:  a file-like object (stream); defaults to the current sys.stdout.
    sep:   string inserted between values, default a space.
    end:   string appended after the last value, default a newline.
    flush: whether to forcibly flush the stream.
```

Yukarıdaki çıktıda print komutunda parantez içine gelecek argümanların anlamları ifade edilmiştir. sep ile ifade edilen parametrenin 2 string arasına gelecek argüman olduğu açıklanmış ve bu değer varsayılan olarak 1 boşluk karakteriymiş. biz bunu alt çizgi yapalım;

```python
print("araş.","gör.","canberk","bolat",sep="_")
araş._gör._canberk_bolat
```

print fonksiyonunda end='\\n' ifadesi, fonksiyon ile yazılan cümlenin sonunda varsayılan olarak satır atlama işlemi yapılacağını ifade etmektedir. Örnekler;

```python
print("canberk","bolat")
print("hakan","nefeslioğlu")
```

```python
#Çıktı:
canberk bolat
hakan nefeslioğlu
```

```python
print("canberk","bolat",end="_")
print("hakan","nefeslioğlu",end="_")
```

```python
#Çıktı:
canberk bolat_hakan nefeslioğlu_
```

`input` fonksiyonu

Kullanıcıdan veri girişi yapması için input fonksiyonu kullanılır. Örnek;

```python
deger=input("Bir değer girin:")
```

```python
deger=input("Bir değer girin:")
#Çıktı:
Bir değer girin:
```

```python
deger=input("Bir değer girin:")
#Çıktı:
Bir değer girin:22

deger
Out[]: '22'
```

<div class="not-kutu">

`input` fonksiyonu daima **string** değer alır. Örneğin integer olarak değer almak için kodu şu şekilde yazabiliriz → `deger=int(input("Bir değer girin:"))`

</div>

### Print Fonksiyonunda Metin İçine Parametre Yerleştirmek

**%(veri tipi karakteri) kullanarak:**

Metin içine yerleştirile (%) karakterinin hemen arkasına bu noktaya atanacak olan parametrenin veri tipini ifade eden karakterler yazılır. Aşağıda örnek bir kod verilmiştir.

```python
#Metin içine yerleştirilecek parametrelere değer atanması;
x="c"
y=2
z=2.25

#x, y ve z parametrelerinin metin içine yerleştirilmesi
print("a değeri:%s  ,  b değeri:%f  ,  c değeri:%d"%(x,y,z))
##RUN:
a değeri:c  ,  b değeri:2.000000  ,  c değeri:2
```

Yukarıdaki kodda metin içerinde parametrelerin yerleştirildiği yerler (%) ile belirtilmiştir.

Birinci parametre ilk (%)'nin yerine, ikinci parametre ikinci (%)'nin yerine, üçüncü parametre üçüncü (%)^nin yerine yerleştirilmiştir. 

Yukarıdaki örnekte
1. parametre = x
2. parametre = y
3. parametre = z 'dir. Bu sıra (") karakterleri arasında yazılmış olan metinin ardından (%) karakterinden sonra parantez içine yazılmış olan parametrelerin sırasına göre belirlenir. 

Metin içindeki (%)'nin ardına yazılan harfler, metin içine yerleştirilecek olan parametre değerinin hangi veri tipi ile yerleştirileceğini ifade eder. Bazı veri tiplerinin karşılıkları aşağıda verilmiştir.

s → string  
f → float(ondalık sayı)  
d → 10'luk tabanda tamsayı  
.1f → virgül(,)'den sonra 1 basamaklı ondalık sayı  
.2f → virgül(,)'den sonra 2 basamaklı ondalık sayı

**Küme parantezi kullanarak:**

```python
#Metin içine yerleştirilecek parametrelere değer atanması;
x="canberk"
y=3
z="bolat"

#x, y ve z parametrelerinin metin içine yerleştirilmesi
print("personelin ismi {0}, soyismi {2}, ve sicil nosu: {1}".format(x,y,z))
##RUN:
personelin ismi canberk, soyismi bolat, ve sicil nosu: 3
```

Yukarıdaki kod örneğinde, metin içine yerleştirilecek parametreler print fonksiyonu içine yazılan metnin ardından (.format) ifadesinden sonra açılan parantezin içindeki elemanlardan çekilir.

Metin içine yerleştirilen {0} ifadesi, ".format()"'da parantez içindeki elemanlardan indeks numarası 0 olan elemanı ifade eder. Yukarıdaki örnekte;  
{0} → x'i  
{1} → y'yi  
{2} → z'yi ifade etmektedir.

".format" ifadesinde parantez içine, başına (\*) simgesini koyarak bir listenin adını yazarsak, metin içine küme parantezi ile yazılan indeks numaraları ilgili listenin aynı indeksli elemanını döndürür. Örnek kod aşağıda verilmiştir.

```python
a=["canberk",3,"bolat"]

print("personelin ismi {0}, soyismi {2}, ve sicil nosu: {1}".format(*a))
##RUN:
personelin ismi canberk, soyismi bolat, ve sicil nosu: 3
```

Yukarıdaki kodda metin içine yerleştirilen parametrenin veri tipinin ne olacağını belirlemek için küme parantezi içine yazılacak olan indeks numarasının yanına aşağıda örneği verilen veri tipi karakterleri eklenir. Aşağıdaki kodda indeks numarası 1 olan eleman, float veri tipinde döndürülülecektir. 

```python
print("personelin ismi {0}, soyismi {2}, ve sicil nosu: {1:f}".format(*a))
##RUN:
personelin ismi canberk, soyismi bolat, ve sicil nosu: 3.000000
```

Aşağıdaki kodda indeks numarası 1 olan eleman, vürgül(,)'den sonra 2 rakam bulunan ondalık sayı(float) veri tipinde döndürülecektir.

```python
print("personelin ismi {0}, soyismi {2}, ve sicil nosu: {1:.2f}".format(*a))
##RUN:
personelin ismi canberk, soyismi bolat, ve sicil nosu: 3.00
```

**Print fonksiyonuna yazılan ifadeleri virgül(,) ile ayırarak:**

```python
#Metin içine yerleştirilecek parametrelere değer atanması;
x="canberk"
y=3
z="bolat"

#x, y ve z parametrelerinin metin içine yerleştirilmesi
print("personelin ismi", x ,", soyismi", z ,"ve sicil nosu:", y )
##RUN:
personelin ismi canberk , soyismi bolat ve sicil nosu: 3
```

Yukarıdaki örnek kodda, metin içindeki tüm ifadeler, virgüller ile ayrılarak sırasıyla yazılmıştır.

## Karşılaştırma İşleçleri

<div class="sutunlar">

<div class="sutun">

Eşitlik İşleci → (==)  iki değerin birbirine eşit olup olmadığını sorgular

</div>

<div class="sutun">

```python
1==1
Out[]: True
1==2
Out[]: False
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Eşit değil işleci → (!=)  iki değerin birbirine eşit olup olmadığını sorgular

</div>

<div class="sutun">

```python
1!=2
Out[]: True
1!=1
Out[]: False
```

</div>

</div>

Büyüktür → (\>)  
Küçüktür → (\<)  
Büyük eşittir → (\>=)  
Küçük eşittir → (\<=)

İşleçler cümle tipi karşılatırma da yapar. Örneğin;

<div class="sutunlar">

<div class="sutun">

```python
"a">"b"
Out[]: False
"b">"a"
Out[]: True
ord("a")
Out[]: 97
ord("b")
Out[]: 98
```

</div>

<div class="sutun">

Bu sıralama karakterlerin desimal kod karşılıklarına göre yapılır ve desimal karşılığı görmek için `ord` fonksiyonu kullanılır

</div>

</div>

## Mantıksal İşleçler

<div class="sutunlar">

<div class="sutun">

ve → and  
veya → or  
değil → not

</div>

<div class="sutun">

> 0 dışındaki tüm değerler true alır. 0 false alır.  
> İçinde karakter bulunduran tüm cümleler true değerini alır. Boş karakter ("") false değeri alır. Yani boş yada 0 olmayan her değer true döndürür.

</div>

</div>

<div class="not-kutu">

Notun devamı dersin klasöründeki "dersnotu3.py" dosyasındadır.

</div>

## Karar Yapıları (if,elif,else)

<div class="sutunlar">

<div class="sutun">

Başlangıç olarak yanda basit bir if yapısı verilmiştir.

</div>

<div class="sutun">

```python
a=10
if a>1:
    print("a 1'den büyüktür")
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Yanda, if ve else'in birlikte kullanımı için bir örnek verilmiştir.

</div>

<div class="sutun">

```python
if a>1:
    print("a 1'den büyüktür")
else:
    print("a 1'den küçüktür yada 1'e eşittir")
```

</div>

</div>

⭐Bir parametrenin değeri 0 ya da " " değilse bu parametre true döner. Bunun bir örneğini aşağıdaki karar yapısında görebiliriz.

```python
a=int(input("Bir sayma sayısı gir:"))
if a:
    print("sayma sayısı girildi")
else:
    print("sayma sayısı girilmedi")
```

Yukarıda verilen karar yapısında a için özel bir koşul girilmemiş olsada a değeri true döndüğü sürece "sayma sayısı girildi" yazacaktır. a değeri false dönerse else'in altındaki "sayma sayısı girilmedi" yazacaktır.

<div class="sutunlar">

<div class="sutun">

Yanda; if, elif ve else'in birlikte kullanımı için bri örnek verilmiştir.

elif'in yanında eşittir işlecinin karar yapılarında kullanımı da görülmektedir.

</div>

<div class="sutun">

```python
a=input("Bir sayı giriniz:")
a=int(a)
if a>1:
    print("Sayı pozitif sayıdır")
elif a==0:
    print("Sayı sıfırdır")
else:
    print("Sayı negatif sayıdır")
```

</div>

</div>

Aşağıda 3 farklı karar yapısı inceleyelim. (Karar yapılarının çıktıları kodların altındaki #Çıktı: satırlarında verilmiştir.)

Karar zinciri kuralları;

1. Bir karar zinciri if ile başlar ve bir karar zincirinde 1’den fazla if olamaz. İkinci bir if varsa yeni bir zincir başlamış demektir.

1. Bir karar zincirinin sonu else ile bitmeyebilir fakat zincirde else var ise bu zincirin son halkasıdır.

1. Herhangi bir koşul true döndürdüğü anda, algoritma karar zincirinden çıkar.

<div class="sutunlar">

<div class="sutun">

```python
a=3
if a>1:
    print("a sayisi 1'den buyuk")
elif a>2:
    print("a sayisi 2'den buyuk")
elif a>3:
    print("a sayisi 3'den buyuk")
elif a>4:
    print("a sayisi 4'den buyuk")
#Çıktı:
a sayisi 1'den buyuk
```

</div>

<div class="sutun">

Yandaki kodda, bir adet if olduğu için "if-elif-elif-elif"'den oluşan bir adet zincir vardır. if'in altındaki ilk koşulda true döndüğü için ilk koşul için print komutu çalışmış ve zincirden çıkılmıştır.

</div>

</div>

<div class="sutunlar">

<div class="sutun">

```python
a=3
if a>1:
    print("a sayisi 1'den buyuk")
if a>2:
    print("a sayisi 2'den buyuk")
if a>3:
    print("a sayisi 3'den buyuk")
if a>4:
    print("a sayisi 4'den buyuk")
#Çıktı:
a sayisi 1'den buyuk
a sayisi 2'den buyuk
```

</div>

<div class="sutun">

Yandaki kodda, dört adet if olduğu için sadece "if"'den oluşan dört adet zincir vardır. İlk 2 if'de true döndüğü için ilk iki if yapısının altındaki print fonksiyonları çalışmıştır.  Her if yapısı ayrı bir zincir olduğu için tüm if koşulları kontrol edilmiştir.

</div>

</div>

<div class="sutunlar">

<div class="sutun">

```python
a=4
if a>1:
    print("a sayisi 1'den buyuk")
elif a>2:
    print("a sayisi 2'den buyuk")
if a>3:
    print("a sayisi 3'den buyuk")
elif a>4:
    print("a sayisi 4'den buyuk")
#Çıktı:
a sayisi 1'den buyuk
a sayisi 3'den buyuk
```

</div>

<div class="sutun">

Yandaki kodda, iki adet if olduğu için "if-elif"'den oluşan iki adet zincir vardır. iki zincirde de if yapıları true döndürdüğü için ilgili print fonksiyonları çalışmış ve zincirlerden çıkılmıştır.

</div>

</div>

Karar yapılarında parantezli koşullar;

Aşağıda aynı karar yapısı parantez ile ve parantez olmadan yazılmıştır. Aradaki farklar kodların yanlarındaki sözde kodlar ile açıklanmıştır.

<div class="sutunlar">

<div class="sutun">

```python
x=10
if not(x==0 or x>9):
    print("sayı belirtilen aralıktadır")
else:
    print("sayı belirtilen aralıkta değildir")
#Çıktı:
sayı belirtilen aralıkta değildir
```

</div>

<div class="sutun">

x=0 ve x\>9 durumlarının herhangi birinin doğru olduğu durum gerçekleşmiyorsa "sayı belirtilen aralıktadır" yaz, değilse "sayı belirtilen aralıkta değildir" yaz.

</div>

</div>

<div class="sutunlar">

<div class="sutun">

```python
x=10
if not x==0 or x>9:
    print("sayı belirtilen aralıktadır")
else:
    print("sayı belirtilen aralıkta değildir")
#Çıktı:
sayı belirtilen aralıktadır
```

</div>

<div class="sutun">

x=0'ın doğru olmaması veya x\>9'un doğru olması durumlarından herhangi birisi gerçekleşirse "sayı belirtilen aralıktadır" yaz, değilse "sayı belirtilen aralıkta değildir" yaz.

</div>

</div>

## Nesne Metodları

Bilgisayardaki bir text dosyasını `open` fonksiyonu ile dosya isimli bir parametreye atayalım.  

```python
dosya=open("C:/Users/Canberk/OneDrive - Anadolu Üniversitesi/Masaüstü/Doktora/Yer Bilimleri için Python/_Dersler ve Ders Dosyaları/_3/dosya.txt")
```

Dosya parametresi artık bir nesnedir. Bu nesne ile kullanılacak metodlar aşağıda açıklanmıştır.

`readline()` → Sıradaki satırı döndürür. (string)

```python
a=dosya.readline()
a
Out[]: '1:49\n'
```

*(dosyanın 1. satırı)*

```python
a=dosya.readline()
a
Out[]: '2:50\n'
```

*(dosyanın 2. satırı)*

```python
a=dosya.readline()
a
Out[]: '3:51\n'
```

*(dosyanın 3. satırı)*

Yukarıdaki kodlarda readline metodu arka arkaya kullanılmıştır. Her bir fonksiyonda bir sonraki satır döndürülmüştür. 

readline(x) → Sıradaki satırdaki x adet karakteri string olarak döndür anlamına gelmektedir. İlgili satırda x adet karakterden daha az karakter kaldıysa sıradaki karakterden son karaktere kadarki karakterleri string olarak döndürür.

`seek()` → Karakter numarası ile ilgili karaktere gider. 

dosya.seek(0) fonksiyonu dosyanın en başına gider.

`strip()` → Satırlarda, baştaki ve sonraki boşluk ve satır atlama karakterlerini siler.

strip metodunu açıklamak için, aşağıda strip metodu kullanılmamış ve kullanılmış kodlar verilmiştir.

```python
for i in dosya:
    print(i)
#Çıktı:
1:49

2:50

3:51

4:52

5:53

6:54

7:55

8:56

9:57

q:113

w:119
...
```

```python
for i in dosya:
    print(i.strip())
#Çıktı:
1:49
2:50
3:51
4:52
5:53
6:54
7:55
8:56
9:57
q:113
w:119
...
```

Soldaki kodlarda görüldüğü gibi strip metodu kullanıldığı durumda satır atlama karakterleri silinmiştir.

<div class="sutunlar">

<div class="sutun">

`close()` → Dosyayı kapatır. Örneği yanda verilmiştir.

</div>

<div class="sutun">

```python
dosya.close()
```

</div>

</div>

🌟 close fonksiyonu, ilgili dosyayı dosyadaki değişiklikleri kaydettikten sonra kapatır

`read()` → Dosyanın tamamını tek seferde boşluk ve satır atlama karakterleri olmadan bir cümle olarak getirir. (String)

Aşağıda, dosya metnini read metodu ile cumle parametresine atanması ve cumle parametresinin çıktısı verilmiştir.

```python
cumle=dosya.read()
cumle
Out[]: '1:49\n2:50\n3:51\n4:52\n5:53\n6:54\n7:55\n8:56\n9:57\nq:113\nw:119\ne:101\nr:114\nt:116\ny:121\nu:117\nı:305\no:111\np:112\nğ:287\nü:252\na:97\ns:115\nd:100\nf:102\ng:103\nh:104\nj:106\nk:107\nl:108\nş:351\ni:105\nz:122\nx:120\nc:99\nv:118\nb:98\nn:110\nm:109\nö:246\nç:231\n.:46\n'
```

<div class="sutunlar">

<div class="sutun">

`readlines()` → dosyanın satırlarını listenin elamanları olarak getirir (list). Dosya isimli text'in tüm satıları a listesinin elemanlarına atanır. Örnek ➡️➡️

`write()` → Var olan bir dosyanın üzerine yazmak için kullanılır.  
write metodunu kullanabilmek için üzerine yazılacak nesnenin yazılabilir bir  
nesne olması gerekir. Bu nedenle nesneyi açarken kullanılacak open metodu  
aşağıdaki gibi düzenlenmelidir.

Nesne ismi: dosya  
Open method kipi: w  
NOT:     

w -\> üzerine yazma kipi (yazmadan önce herşeyi siler)

r -\> salt okuma kipi (Sadece okuma yapılaiblir)

a -\> sonuna ekleme kipi (Var olan yazının sonuna ekler)

Öncelikle key isimli parametreye rastgele karakterlerden oluşan bir cümle atadık. Sonrasında key içindeki tüm karakterleri decimal kodları ile birlikte dosya isimli  
text dosyasına yazdırdık.

```python
key="123456789qwertyuıopğüasdfghjklşizxcvbnmöç."

dosya=open("C:/Users/Canberk/OneDrive - Anadolu Üniversitesi/Masaüstü/Doktora/Yer Bilimleri için Python/_Dersler ve Ders Dosyaları/_3/dosya.txt","w")

for i in key:
    dosya.write(str(i)+":"+str(ord(i))+"\n")
print("dosya oluşturuldu")
dosya.close()
dosya oluşturuldu
```

</div>

<div class="sutun">

```python
⬇️Örnek⬇️
a=dosya.readlines()
a
Out[]: 
['1:49\n',
 '2:50\n',
 '3:51\n',
 '4:52\n',
 '5:53\n',
 '6:54\n',
 '7:55\n',
 '8:56\n',
 '9:57\n',
 '0:48\n',
 '*:42\n',
 '-:45\n',
 'q:113\n',
 'w:119\n',
 'e:101\n',
 'r:114\n',
 't:116\n',
 'y:121\n',
 'u:117\n',
 'ı:305\n',
 'o:111\n',
 'p:112\n',
 'a:97\n',
 's:115\n',
 'd:100\n',
 'f:102\n',
 'g:103\n',
 'h:104\n',
 'j:106\n',
 'k:107\n',
 'l:108\n',
 'i:105\n',
 ',:44\n',
 '<:60\n',
 'z:122\n',
 'x:120\n',
 'c:99\n',
 'v:118\n',
 'b:98\n',
 'n:110\n',
 'm:109\n',
 '.:46\n']
type(a)
Out[]: list
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Üzerine yazılmadan önceki text dosyası

```text
1:49
2:50
3:51
4:52
5:53
6:54
7:55
8:56
9:57
0:48
*:42
-:45
q:113
w:119
e:101
r:114
t:116
y:121
u:117
ı:305
o:111
p:112
a:97
s:115
d:100
f:102
g:103
h:104
j:106
k:107
l:108
i:105
,:44
<:60
z:122
x:120
c:99
v:118
b:98
n:110
m:109
.:46
```

</div>

<div class="sutun">

Üzerine yazıldıktan sonraki text dosyası

```text
1:49
2:50
3:51
4:52
5:53
6:54
7:55
8:56
9:57
q:113
w:119
e:101
r:114
t:116
y:121
u:117
ı:305
o:111
p:112
ğ:287
ü:252
a:97
s:115
d:100
f:102
g:103
h:104
j:106
k:107
l:108
ş:351
i:105
z:122
x:120
c:99
v:118
b:98
n:110
m:109
ö:246
ç:231
.:46
```

</div>

</div>

## Hata Ayıklama

`try`   ...   `except`   ...     →    try-except yapısı, kullanıcıya olası hatalar için hata türüne göre hata mesajları düzenlenmesi için kullanılır. Örnek;

```python
#Kullanıcıdan toplamlarını hesaplamak üzere a ve b sayıları için giriş yapmasını isteyelim.
a=int(input("a sayısını giriniz: "))
b=int(input("b sayısını giriniz: "))
c=a+b
print("a+b=",c)
```

Fakat yukarıdaki kodda, kullanıcı sayı yerine kakrakter girerse python aşağıdaki hata mesajını verir

```python
##RUN:
a sayısını giriniz: 2
b sayısını giriniz: b
Traceback (most recent call last):
  File "<ipython-input-3-0d8e4ff377ec>", line 2, in <module>
    b=int(input("b sayısını giriniz: "))
ValueError: invalid literal for int() with base 10: 'b'
```

Yukarıdaki varsayılan hata mesajı yerine özelleştirilmiş bir hata mesajı düzenlemek için kullanılacak kod yapısı aşağıda verilmiştir.

```python
try:
		a=int(input("a sayısını giriniz: "))
		b=int(input("b sayısını giriniz: "))
		c=a+b
		print("a+b=",c)
except ValueError:
		print("Lütfen sayı giriniz")
```

Yukarıdaki kod yapısında olası hataların oluşacağı dizin `try` bloğu içine yazılır. `except` deyiminin yanında belirtilen hata türü için üretilecek hata mesajı `except` bloğunun içine yazılır. Yukarıdaki kod çalıştırıldığında ve sayı yerine karakter girişi yapıdığında aşağıda görüldüğü gibi python daha önce tanımlanmış olan hata mesajını verir. 

```python
##RUN:
a sayısını giriniz: 2
b sayısını giriniz: b

Lütfen sayı giriniz
```

Hem sayı yerine karakter igirşi hem de 0'a bölünme hataları için ayrı ayrı hata mesajları tanımlayabiliriz. Örnek kod ve iki farklı kullanıcı girişi için python'ın verdiği hata mesajları aşağıda verilmiştir.

```python
try:
		a=int(input("a sayısını giriniz: "))
		b=int(input("b sayısını giriniz: "))
		c=a/b
		print("a/b=",c)
except ValueError:
		print("Lütfen sayı giriniz")
except ZeroDivisionError:
    print("b sayısı 0 olamaz!")

##RUN:
a sayısını giriniz: 2
b sayısını giriniz: b

Lütfen sayı giriniz

##RUN:
a sayısını giriniz: 2
b sayısını giriniz: 0

b sayısı 0 olamaz!
```

2 farklı hata türü için tek bir hata mesajı vereceksek kodu aşağıdaki gibi düzenleyebiliriz.

```python
try:
		a=int(input("a sayısını giriniz: "))
		b=int(input("b sayısını giriniz: "))
		c=a/b
		print("a/b=",c)
except(ValueError,ZeroDivisionError):
		print("Hatalı giriş yaptınız")

##RUN:
a sayısını giriniz: 2
b sayısını giriniz: 0

Hatalı giriş yaptınız

##RUN:
a sayısını giriniz: 2
b sayısını giriniz: b

Hatalı giriş yaptınız
```

Hata kontrolünü adım adım gerçekleştirmek amacıyla; tanımlanan hatanın gerçekleşmemesi durumunda yapılacak sıradaki hata kontrolünü,  `try`   ...   `except`   ...  `else` ...   yapısı ile tanımlayabiliriz. Örnek kod aşağıda verilmiştir.

```python
try:
	a=int(input("a sayısını giriniz: "))
	b=int(input("b sayısını giriniz: "))
except ValueError:
	print("Lütfen sayı giriniz.")
else:
    try:
        c=a/b
        print(c)
    except ZeroDivisionError:
        print("b sayısı 0 olamaz!")
```

Python'da tanımlı olmayan bir hata tipini kendimiz tanımlayabiliriz. Bunun için raise deyimi kullanılır. Türkçe karakterlerin kullanılması durumunda verilecek bir hata mesajı tasarımı aşağıdaki kodda verilmiştir.

```python
tr_karakter = "şçğüöıİ"
parola = input("Parolanız: ")
for i in parola:
    if i in tr_karakter:
        raise TypeError("Parolada Türkçe karakter kullanılamaz!")
    else:
        pass
print("Parola kabul edildi!")
```

Yukarıdaki kodun çalıştırılması ve türkçe karqakter girilmesi durumunda kullanıcıya verilecek olan hata mesajı aşağıda verilmiştir.

```python
##RUN:
Parolanız: şasdf
Traceback (most recent call last):

  File "<ipython-input-7-85fd006d5f93>", line 7, in <module>
    raise TypeError("Parolada Türkçe karakter kullanılamaz!")

TypeError: Parolada Türkçe karakter kullanılamaz!
```

Aşağıdaki koda python'dan alınana bazı hata tiplerine örnekler verilmiştir.

```python

#NAME ERROR
a=Canberk
Traceback (most recent call last):

  File "<ipython-input-9-c02e1fe81043>", line 1, in <module>
    a=Canberk

NameError: name 'Canberk' is not defined

#ZERO DIVISION ERROR
a=1/0
Traceback (most recent call last):

  File "<ipython-input-10-023a503edd86>", line 1, in <module>
    a=1/0

ZeroDivisionError: division by zero

#SYNTAX ERROR
while 1=1 print("Canberk")
  File "<ipython-input-13-24f1170aa863>", line 1
    while 1=1 print("Canberk")
           ^
SyntaxError: invalid syntax

#TYPE ERROR
a=2+"2"
Traceback (most recent call last):

  File "<ipython-input-14-5f5b846d863a>", line 1, in <module>
    a=2+"2"

TypeError: unsupported operand type(s) for +: 'int' and 'str'

#VALUE ERROR
a=int("c")
Traceback (most recent call last):

  File "<ipython-input-15-13a99a4141d1>", line 1, in <module>
    a=int("c")

ValueError: invalid literal for int() with base 10: 'c'

#INDEX ERROR
a=[1,3,5,7]

a[5]
Traceback (most recent call last):

  File "<ipython-input-17-4a84d856522b>", line 1, in <module>
    a[5]

IndexError: list index out of range
```

Python dilindeki ön tanımlı hataların tam listesini ve hangi durumlarda yayınlandıklarını [resmi Python dökümanlarından](https://docs.python.org/3/library/exceptions.html) okuyabilirsiniz.

## Tuple Yapıları

TUPLE'a şimdilik değiştirilemeyen listeler diyelim. Daha sonra daha ayrıntılı ele alacağız.

Çok elemanlı →

**Liste**

a=\[1,"a",2\]

**Tuple**

a=(1,"a",2)  
ya da  
a=1,"a",2

Tek elemanlı →

a=\["b"\]

a=("b",)  
ya da  
a="b",

\*Tek elamanlı tuple tanımlarken elemandan sonra (,) konulmalıdır. (,) konulmazsa tuple tanımlamak yerine bir parametreye değer atamış oluruz. Örn;  
a=("canberk") → bu örnekte a parametresine string bir değer atanmıştır, A parametresinin veri tipi string olur.  
a=("canberk",) → bu örnekte 1 elemandan oluşan bir tuple tanımlanmış olur. a parametresinin veri tipi tuple'dır.

Boş →

a=\[\]

a=()

Paket açma →

```python
a=[1,"a",2]
#x,y ve z parametrelerine a listesinin elemanlarını atayalım;
x,y,z=a
x
Out[11]: 1
y
Out[12]: 'a'
z
Out[13]: 2
```

```python
a=(1,"a",2)
#x,y ve z parametrelerine a tuple'ının elemanlarını atayalım;
x,y,z=a
x
Out[16]: 1
y
Out[17]: 'a'
z
Out[18]: 2
```

Birleştirme →

```python
a=[1,"a",2]
b=[4,"x",17]
c=a+b
c
Out[22]: [1, 'a', 2, 4, 'x', 17]
```

```python
a=(1,"a",2)
b=(4,"x",17)
c=a+b
c
Out[26]: (1, 'a', 2, 4, 'x', 17)
```

Değer okuma →

```python
a=[1,"a",2]

a[1]
Out[30]: 'a'
a[2]
Out[31]: 2
```

```python
b=(1,"a",2)

b[1]
Out[34]: 'a'
b[2]
Out[35]: 2
```

Değer  
değiştirme →

\*Tuple'ların elemanları değiştirilemez ve silinemez

```python
a=[1,"a",2]
a[0]=3
a
Out[39]: [3, 'a', 2]
```

```python
b=(1,"a",2)
b[0]=3
#Hata Mesajı:
Traceback (most recent call last):
  File "<ipython-input-40-ece37ada059a>", line 1, in <module>
    b[0]=3
TypeError: 'tuple' object does not support item assignment
```

Eleman ekleme →

\*Tuple'lara eleman eklenemez

```python
a=[1,"a",2]
a.append(4)
a
Out[43]: [1, 'a', 2, 4]
```

```python
b=(1,"a",2)
b.append(4)
#Hata Mesajı:
Traceback (most recent call last):
  File "<ipython-input-45-7566fbe11e6f>", line 1, in <module>
    b.append(4)
AttributeError: 'tuple' object has no attribute 'append
```

`count` ve `index` komutları hem liste hem de tuple yapıları ile kullanılabilir. Aşağıda örnek kodlar verilmiştir.

<div class="sutunlar">

<div class="sutun">

```python
a=[1, 'a', 2, 4, 4]

a.index(4)
Out[46]: 3
a.index(1)
Out[47]: 0
a.index("a")
Out[48]: 1

a.count(4)
Out[53]: 2
a.count(1)
Out[54]: 1
b.count("a")
Out[55]: 1
```

</div>

<div class="sutun">

```python
b=(1,"a",2 ,2)

b.index("a")
Out[91]: 1
b.index(1)
Out[92]: 0
b.index(2)
Out[93]: 2

b.count(2)
Out[94]: 2
b.count(1)
Out[95]: 1
b.count("a")
Out[96]: 1
```

</div>

</div>

## Python'da Sözlükler

Python'da sözlükler küme paranezi ile tanımlanırlar. Aşağıda örnek bir liste tanımı verilmiştir.

```python
s={"ankara":6,"eskisehir":26,"istanbul":34}
```

Yukarıdaki tanımlanan s isimli sözlük 3 elemandan oluşmaktadır. Bunu aşağıda len fonksiyonu ile doğrulayalım.

```python
len(s)
Out[25]: 3
```

Sözlüklerde her elemanda (:)'den önceki ifadeler anahtar ifadeye anahtar(key), (:)'den sonraki ifadelere değer(value) denir. Sözlüklerden değer döndürmek için indeks numarası yerine anahtar sözcükler kullanılır. Bu yönüyle, sözlüklerin kullanımını excel'deki "düşeyara" işlevine benzetebiliriz. Aşağıda bir sözlükten ve bir listeden değer döndürme örnekleri birlikte verilmiştir.

<div class="sutunlar">

<div class="sutun">

Sözlük

```python
s={"van":65,"bolu":14,"ağrı":4}

s["bolu"]
Out[32]: 14
```

</div>

<div class="sutun">

Liste

```python
s=[["van",65],["bolu",14],["ağrı",4]]

s[1][1]
Out[34]: 14
```

</div>

</div>

Yukarıda da görüldğü gibi sözlükler indeks numaraları ile değil anahtar ifadeler kullanılarak değer döndürür. İndeks kullanılmadığı için;

⭐ Sözlüklerde elemanların sözlük içindeki sıralamasının hiç bir önemi yoktur.

Sözlüklerin değerleri yine bir sözlük olabilir. Örnek bir sözlük aşağıda verilmiştir.

```python
k={"canberk":{"bölüm":"insaat",
              "dahili":1234,
              "oda":114},
   "ali":{"bölüm":"kimya",
          "dahili":9999,
          "oda":101}}

#yukarıdaki sözlük tanımlaması, aşağıdaki gibi tek bir satırda da yapılabilirdi.
k={"canberk":{"bölüm":"insaat","dahili":1234,"oda":114},"ali":{"bölüm":"kimya","dahili":9999,"oda":101}}
```

Yukardaki k sözlüğü, anahtar ifadeleri "canberk" ve "ali" olan 2 elemandan oluşmaktadır. Her iki elemanın değeri de 3 elemandan oluşan sözlüklerdir. k sözlüğünden canberk'in dahili'sini aşağıdaki gibi döndürebiliriz.

```python
k["canberk"]["dahili"]
Out[43]: 1234
```

Sözlüklerde anahtar ifadeler için sadece değiştirilemez veri tipleri kullanılabilir. Anahtar ifade ve değer için kullanılabiliecek veri tipleri aşağıda verilmiştir.

<div class="sutunlar">

<div class="sutun">

Anahtar

- Tuple

- Sayı

- Karakter dizileri (string)

</div>

<div class="sutun">

Değer

- Tuple

- Sayı

- Karakter dizileri (string)

- Listeler

- Sözlükler

</div>

</div>

Bir sayıyı parametreye atayarak bu parametreyi sözlük tanımlama işleminde kullanabiliriz. Bu parametrenin o anki değeri sözlüğe anahtar olarak atanır. Tanımlama işleminden sonra ilgili parametrenin değeri değişsede sözlükteki anahtar değişmez. Bu durumun örneği aşağıda verilmiştir.

```python
x=6
y=7
sozluk={x:"ankara",y:"antalya"}
#aşağıda tanımlanan sözlükte x ve y parametreleri yerine 6 ve 7 değerlerinin
#yazıldığını görmekteyiz
sozluk
Out[59]: {6: 'ankara', 7: 'antalya'}
#Aşağıda görüldüğü gibi x ve y parametrelerinin değeri değişse bile
#sozlukteki anahtar değerler değişmez
x=1
y=2
sozluk
Out[62]: {6: 'ankara', 7: 'antalya'}
```

<div class="sutunlar">

<div class="sutun">

Sözlüğe eleman ekleme →

</div>

<div class="sutun">

```python
s={"van":65,"bolu":11,"ağrı":4}
#Yukarıdaki sözlüğe ordu ve plakasını ekleyelim
s["ordu"]=52
#Sözlüğün son haline bakalım
s
Out[65]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlükteki elemanı değiştirme →

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
#Yukarıdaki sözlükte bolunun plakasının yanlış olduğunu farkettik.
#Hadi sözlükte Bolu'nun plakasını değiştirelim
s["bolu"]=14
#Sözlüğün son haline bakalım
s
Out[68]: {'van': 65, 'bolu': 14, 'ağrı': 4, 'ordu': 52}
```

</div>

</div>

Eğer bir döngü bir sözlüğün içinde dönüyorsa, döngünün değişkeni anahtar sözcüklerinin değerlerini alır. Aşağıdaki örneği inceleyelim;

```python
plakalar={'van': 65, 'bolu': 14, 'ağrı': 4, 'ordu': 52}

for i in plakalar:
    print(i)
##RUN:
van
bolu
ağrı
ordu

##Yukarıda görüldüğü gibi döngünün değişkeni olan "i" değeri anahtar sözcükleri döndürür . Anahtar sözcüklerin değerlerini yazdırmak için plaklar[i] ifadesini kullanabiliriz. Örnek döngü aşağıda verilmiştir.

for i in plakalar:
    print(i,": ",plakalar[i])
##RUN:
van :  65
bolu :  14
ağrı :  4
ordu :  52
```

**Döngüler ile sözlük üretmek**

Bir sözlüğü tanımlarken, sözlüğü ifade edeceğimiz süslü parantezlerin içinde for döngüsü kullanarak hızlı bir şekilde sözlük üretebiliriz. Aşağıdaki öğrenği inceleyelim;

```python
#Türk alfebesindeki harflerin yer aldığı bir metni "harfler" değişkenine atayalım;
harfler="abcçdefgğhıijklmnoöprsştuüvyz"
#Aşağıdaki sözlük tanımlama satırında, yazılacak olan döngü yukarıdaki harflerden
#oluşan metnin içinde dönecektir.
#s isimli bir sözlük tanımlayalım. Bu sözlük harflerin ve alfabedeki sıralarının
#yer aldığı ahahtar ve değer ifadelerinden oluşsun;

s={i:harfler.index(i)+1 for i in harfler}
```

⬇️ Aşağıda, yukarıdaki kod satırı ile oluşturulan s sözlüğünün çıktısı görülebilir.

<div class="sutunlar">

<div class="sutun">

```python
⬇️
s
Out[26]: 
{'a': 1,
 'b': 2,
 'c': 3,
 'ç': 4,
 'd': 5,
 'e': 6,
 'f': 7,
 'g': 8,
 'h': 9,
 'ı': 10,
 'i': 11,
 'j': 12,
 'k': 13,
 'l': 14,
 'm': 15,
 'n': 16,
 'o': 17,
 'ö': 18,
 'p': 19,
 'r': 20,
 's': 21,
 'ş': 22,
 't': 23,
 'u': 24,
 'ü': 25,
 'v': 26,
 'y': 27,
 'z': 28}
```

</div>

<div class="sutun">

---

> Yukarıda döngü kullanalarak bir sözlük oluşturma işlemi yaptık. Bu işlemi tek bir kod satırında, kullanacağımız döngü yapısını, sözlüğü oluşturduğumuz süslü parantezler içine yazarak yapabildik. Bu işlemin kısa ve pratik yoluydu. aynı işlemi boş bir sözlük oluşturup ayroca bir for döngüsü ile bu sözlüğe eleman ekleyerek de yapabilirdik. Aşağıda buna örnek bir kod yapısını inceleyebiliriz.

```python
harfler="abcçdefgğhıijklmnoöprsştuüvyz"

#sozluk adında boş bir sözlük oluşturalım;
sozluk={}

#bu sözlüğe, ilgili elemanları ekleyecek for döngüsünü yazalım;
for i in harfler:
		sozluk[i]=harfler.index(i)+1

#Aşağıda oluşturduğumuz "sozluk" ismindeki sözlüğün çıktısını görebiliriz. Oluşturduğumuz sözlük, solda çıktısı verilen "s" isimli sözlükle birebir aynıdır.
sozluk
Out[5]:
{'a': 1, 'b': 2, 'c': 3, 'ç': 4, 'd': 5, 'e': 6, 'f': 7, 'g': 8, 'ğ': 9, 'h': 10, 'ı': 11, 'i': 12, 'j': 13, 'k': 14, 'l': 15, 'm': 16, 'n': 17, 'o': 18, 'ö': 19, 'p': 20, 'r': 21, 's': 22, 'ş': 23, 't': 24, 'u': 25, 'ü': 26, 'v': 27, 'y': 28, 'z': 29}
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `keys()` metodu: Bir sözlüğün anahtar değerlerini döndürür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.keys()
a
Out[10]: dict_keys(['van', 'bolu', 'ağrı', 'ordu'])
#a değişkenin veri tipini kontrol edelim.
type(a)
Out[12]: dict_keys
#Görüldüğü gibi a değişkeninin veri tipi bir "dict_keys" nesnesidir. Bu nesneyi programımızda farklı veri tiplerine dönüştürerek kullanabiliriz. Aşağıda bazı dönüşüm örnekleri verelim.

"""Listeye dönüştürelim;"""
a=list(a)
a
Out[14]: ['van', 'bolu', 'ağrı', 'ordu']

"""Tuple'a dönüştürelim;"""
a=tuple(a)
a
Out[16]: ('van', 'bolu', 'ağrı', 'ordu')

```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `values()` metodu: Bir sözlüğün anahtar değerlerini döndürür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.values()
a
Out[25]: dict_values([65, 11, 4, 52])
type(a)
Out[26]: dict_values
#Görüldüğü gibi a değişkeninin veri tipi bir "dict_values" nesnesidir. Bu nesneyi programımızda farklı veri tiplerine dönüştürerek kullanabiliriz. Aşağıda bazı dönüşüm örnekleri verelim.

"""Listeye dönüştürelim;"""
a=list(a)
a
Out[27]: [65, 11, 4, 52]

"""Tuple'a dönüştürelim;"""
a=tuple(a)
a
Out[28]: (65, 11, 4, 52)

```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `sorted()` metodu: Bir sözlüğün anahtar değerlerini (alfabetik ya da nümerik olarak) sıralar ve liste olarak döndürür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=sorted(s)
a
Out[22]: ['ağrı', 'bolu', 'ordu', 'van']
type(a)
Out[23]: list

```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `items()` metodu: Sözlüğün elemanlarını döndürür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.items()
a
Out[30]: dict_items([('van', 65), ('bolu', 11), ('ağrı', 4), ('ordu', 52)])
type(a)
Out[31]: dict_items
#Görüldüğü gibi a değişkeninin veri tipi bir "dict_items" nesnesidir. Bu nesneyi programımızda farklı veri tiplerine dönüştürerek kullanabiliriz. Aşağıda bazı dönüşüm örnekleri verelim.

"""Listeye dönüştürelim;"""
a=list(a)
a
Out[36]: [('van', 65), ('bolu', 11), ('ağrı', 4), ('ordu', 52)]
type(a)
Out[37]: list
type(a[0])
Out[38]: tuple
#Yukarıda a nesnesini bir listeye dönüştürdük. a'nın veri tipini kontol ettğimizde a'nın bir liste olduğunu görmekteyiz fakat a listesinin elemanları için bir kontrol yaptığımızda a listesinin her bir elemanının birer tuple olduğu anlaşılmaktatır.

"""Tuple'a dönüştürelim;"""
a=tuple(a)
a
Out[39]: (('van', 65), ('bolu', 11), ('ağrı', 4), ('ordu', 52))
type(a)
Out[40]: tuple

#Eğer doğrudan s sözlüğü içinde dönecek bir döngü yazarsak döngünün değişkenin sözlüğün anahtarlarını döndürür. Örnek aşağıdadır;
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
for i in s:
    print(i)
##RUN:
van
bolu
ağrı
ordu

#Eğer doğrudan s sözlüğü yerine s.items() içinde dönecek bir döngü yazarsak döngünün değişkeni sözlüğün anahtar ve değer ifadelerini içeren tuple nesnelerini döndürür. Örneği aşağıdadır;
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
for i in s.items():
    print(i)
##RUN:
('van', 65)
('bolu', 11)
('ağrı', 4)
('ordu', 52)
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `get()` metodu: Sözlüğün içindeki bir eleman yoksa "bulunamadı" gibi bir değer almasını sağlar. Eğer anahtarı bulursa bu anahtarın değerini döndürür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.get("eskişehir","Bulunamadı")
a
Out[48]: 'Bulunamadı'
#Yukarıdaki kodda, sözlükteki anahtar kelimelerin içinde "eskişehir" olmadığı için "Bulunamadı" string değeri döndürüldü.

s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.get("ağrı","Bulunamadı")
a
Out[49]: 4
#Yukarıdaki kodda, sözlükteki anahtar kelimelerin içinde "ağrı" var olduğu için "ağrı"'nın değeri döndürüldü.
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `pop``()` metodu: pop fonksiyonu ile anahtar değeri verilen sözlük öğesi sözlükten silinir ve silinen sözlük öğesinin değeri döndürülür.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
a=s.pop("bolu")
#a parametresi, aşağıda görüldüğü gibi bolu anahtar kelimesinin değerini alır.
a
Out[4]: 11
#Aşağıda "bolu" anahtar kelimesinin yer aldığı sözlük öğesinin sözlükten silindiği görülmektedir.
s
Out[5]: {'van': 65, 'ağrı': 4, 'ordu': 52}

# ⭐ pop() fonksiyonu sözlükler ile kullanıldığında parantezin içi boş olamaz.
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `copy()` metodu:  copy() metodu sözlüğü gerçek anlamda kopyalar. Sağdaki örnekte bunun anlamını daha iyi kavrayacaksınız.

</div>

<div class="sutun">

```python
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
#Aşağıda s sözlüğünü s2 parametresini eşitleyelim;
s2=s
#s2 sölüğünün çıktısına bakalım;
s2
Out[8]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
#s2 sözlüğü, s sözlüğünün birebir aynısı oldu. Fakat bu yöntemle kopyalama yapılırsa, s sözlüğünde bir değişiklik olduğunda s2 sözlüğünde de aynı değişiklik olmaktadır. Aşağıda s sözlüğüne yeni bir eleman ekleyip s2 sözlüğünde ne olduğunu kontrol edelim;
s["muş"]=49
s
Out[10]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52, 'muş': 49}
#Şimdi s2 sözlüğüne bakalım;
s2
Out[11]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52, 'muş': 49}
#Görüldüğü gibi muş ilinin plakası s2 sözlüğüne de eklendi. Bu işlem gerçek anlamda bir kopyalama işlemi değildir. Aynı sözlüğe ikinci bir isim vermiş gibi olduk.
#Bu nedenle gerçek anlamda bir kopyalama işlemi yapmak istenirse bu işlem copy() metodu ile yapılmalıdır.
s={'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
s2=s.copy()
s2
Out[12]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
#s sözlüğüne yeni öğe ekleyelim;
s["muş"]=49
s
Out[14]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52, 'muş': 49}
#aynı öğe s2 sözlüğünde de eklendi mi bakalım;
s2
Out[15]: {'van': 65, 'bolu': 11, 'ağrı': 4, 'ordu': 52}
#Yukarıda görüldüğü gibi copy() metodu ile gerçek bir kopyalama işlemi gerçekleştirilmiştir.
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Sözlüklerde `update()` metodu:  var olan bir sözlükteki değerleri , belirtilen başka bir sözlüğün aynı isimli anahtarlarına karşılık gelen değerleri ile günceller.

</div>

<div class="sutun">

```python
#Bir manavın stok bilgilerini veren bir sözlük oluşturalım;
stok={"elma":2,"armut":1,"muz":3,"kivi":5}
#Bir süre sonra tekrar sayım yapıldığında belirlenene güncel stok bilgilerini veren yenistok adında bir sözlüğümüz olsun; 
yenistok={"elma":4,"armut":5,"muz":1,"kivi":2}
#uptade metodunu aşağıdaki satırda görüldüğü gibi kullanırsak stok sözlüğü, yenistok sözlüğündeki değerler ile güncellenecektir.
stok.update(yenistok)
stok
Out[4]: {'elma': 4, 'armut': 5, 'muz': 1, 'kivi': 2}

#yenistok sözlüğünde stok sözlüğünde olmayan yeni bir sözlük öğesi varsa, uptade metodu çalıştığında bu yeni öğe stok sözlüğüne de eklenir. Örneğin;
stok={"elma":2,"armut":1,"muz":3,"kivi":5}
yenistok={"elma":4,"armut":5,"muz":1,"kivi":2,"üzüm":1}
stok.update(yenistok)
stok
Out[8]: {'elma': 4, 'armut': 5, 'muz': 1, 'kivi': 2, 'üzüm': 1}

#stok sözlüğünde olan bir sözlük öğesi, yenistok sözlüğünde yok ise update metodu çalıştığında bu öğe stok sözlüğünden silinmez ve değeri değişmez. Örneğin;
stok={"elma":2,"armut":1,"muz":3,"kivi":5}
yenistok={"elma":4,"armut":5,"kivi":2}
stok.update(yenistok)
stok
Out[12]: {'elma': 4, 'armut': 5, 'muz': 3, 'kivi': 2}
```

</div>

</div>

## Python’da Cümle Metodları

Anlatımlara başlamadan önce konuşacağımız metodları kullanmak için bir cümle(string) oluşturalım;

```python
cumle="Eskişehir Teknik Üniversitesi"
```

<div class="sutunlar">

<div class="sutun">

Cümlelerde `upper()` metodu: Tüm harfleri büyük harf yapar.

</div>

<div class="sutun">

```python
cumle.upper()
Out[20]: 'ESKIŞEHIR TEKNIK ÜNIVERSITESI'
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `lower()` metodu: Tüm harfleri küçük harf yapar.

</div>

<div class="sutun">

```python
cumle.lower()
Out[23]: 'eskişehir teknik üniversitesi'
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `title()` metodu: Kelimelerin baş harflerini büyük, diğer harfleri küçük yapar.

</div>

<div class="sutun">

```python
cumle="eskiŞEhiR TeKNik üniVERsitesi"
cumle.title()
Out[26]: 'Eskişehir Teknik Üniversitesi'
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `in` yapısı: Bir karkater dizisinin cümlenin içinde olup olmadığını sorgular.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"

"Es" in cumle
Out[28]: True

"tek" in cumle
Out[30]: False
#Yapılan sorgulama büyük/küçük harfe duyarlıdır.
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde kaçış karakterleri:

</div>

<div class="sutun">

```python
#Cümlenin içine \n karakteri yazılırsa alt satıra geçilir. Örneğin;
print("Eskişehir \n Teknik Üniversitesi")
##RUN:
Eskişehir 
 Teknik Üniversitesi

#Cümlenin içine \t karakteri yazılırsa ardından gelen metin bir tab girdisi kadar kaydırılır. Örneğin;

print("Eskişehir \t Teknik Üniversitesi")
##RUN:
Eskişehir 	 Teknik Üniversitesi

#Bir cümlede belirli bir görevi olan karakterlerin görevini yerine getirmesini istemiyor, o cümlede sadece metin olarak yer almasını istiyorsak \ işaretini kullanırız. Örneğin;

print("Alt satıra geçmek için \\n işareti kullanılır")
##RUN:
Alt satıra geçmek için \n işareti kullanılır

#Yukarıdaki print fonksiyonunda \n karakterinin önüne \ karakteri yazıldığı için alt satıra geçme işlemi yapılmamıştır. \ ifadesi, cümle içinde sadece metin olarak yer almıştır. 

#Aynı işe yarayan başka bir yöntem de vardır. Bir cümlenin başına r yazılırsa cümle içindeki kaçış karakterleri çalışmaz, cümle içinde sadece metin olarak yer alırlar. Örneğin;

print(r"Alt satıra geçmek için \n işareti kullanılır")
Alt satıra geçmek için \n işareti kullanılır
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `find()` metodu: Belirtilen metnin ilk karakterinin cümle içindeki indexini verir. Aynı metinden birden fazla varsa küçük olan index numarasını yazar.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"

cumle.find("E")
Out[50]: 0

cumle.find("e")
Out[49]: 5
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `endswith()` metodu: Cümlenin belirtilen harf ile bitip bitmediğini sorgular.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"

cumle.endswith("i")
Out[52]: True

cumle.endswith("e")
Out[53]: False
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `startswith()` metodu: Cümlenin belirtilen harf ile başlayıp başlamadığını sorgular.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"

cumle.startswith("E")
Out[54]: True

cumle.startswith("T")
Out[55]: False
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `join()` metodu: Sıralı bir dizinin elemanlarını, elemanların arasına belirtilen karakterleri yerleşitirerek birleştirir.

</div>

<div class="sutun">

```python
#Aşağıdaki listede inşaat mühendisliği bölümünün sınıfları yer almaktadır.
insaat_siniflar=["i1","i2","i3","i4","i5"]

#Bu sınıfları, aralarına " ve " metnini yerleştirerek bir cümle(string) olarak birleştirmek istiyorum. Bunu join metodu ile aşağıda gösterildiği gibi yapabiliriz;

" ve ".join(insaat_siniflar)
Out[62]: 'i1 ve i2 ve i3 ve i4 ve i5'
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `split()` metodu: Cümleyi belirtilen karakterin olduğu yerlerden parçalara böler ve tüm parçaları eleman olarak listeye atar.

</div>

<div class="sutun">

```python
#split() metodunda parantez içine birşey yazılmazsa, cümle boşluk karakterlerinden bölünür. Örneğin;
cumle="Eskişehir Teknik Üniversitesi"

cumle.split()
Out[38]: ['Eskişehir', 'Teknik', 'Üniversitesi']

#Parantez içine "," karakterini yazarsak cümle "," karakterlerinin olduğu yerlerden bölünür. Örneğin;
cumle="Eski,şehir Teknik Üni,versitesi"

cumle.split(",")
Out[43]: ['Eski', 'şehir Teknik Üni', 'versitesi']
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `replace()` metodu: Belirtilen metni, belirtilen metin ile değiştirir.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"
#Yukarıdaki cümleyi ingilizcesi ile değiştirelim;
cumle.replace("Teknik Üniversitesi","Technical University")
Out[46]: 'Eskişehir Technical University'
#Yukarıda görüldüğü gibi parantez içine önce eski metin sonra yeni metin yazılır.
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `strip()` metodu: Metnin başındaki ve sonundaki boşluk karakterlerini kaldırır. Bu boşluk karakterlerine \\n ve \\t kaçış karakterleri de dahildir.

</div>

<div class="sutun">

```python
cumle="      Eskişehir Teknik Üniversitesi   "

cumle.strip()
Out[64]: 'Eskişehir Teknik Üniversitesi'
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Cümlelerde `count()` metodu: Belirtilen bir metnin cümle içinde kaç adet yer aldığını verir.

</div>

<div class="sutun">

```python
cumle="Eskişehir Teknik Üniversitesi"
cumle.count("e")
Out[77]: 4
```

</div>

</div>

## NUMPY Kütüphanesi

Numpy Python’ın en yaygın kütüphanelerinden biridir. Genel anlamda matamatiksel işlemler ve özellikle matris işlemleri konusunda yetkin bir kütüphanedir. Öncelikle Numpy kütüphanesini import etmemiz gerekmektedir. Numpy kütüphanesi Anaconda paketi içinde yer almaktadır. Dolayısıyla Anaconda kullanıyorsak bu kütüphaneyi bilgisayarımıza indirmemize gerek yoktur. Fakat kütüphaneyi kullanabilmemiz için bilgisayarda var olan bu kütüphaneyi çalışma ortamımıza import etmemiz gerekmektedir. Bunun için aşağıda gösterildiği gibi import komutu ile gerçekleştirebiliriz.

```python
import numpy as np
#Yukarıda kod, numpy kütüphanesini np olarak import eder. Sonraki satırlarda bir numpy fonksiyonu kullanmak istersek fonksiyonun başına aşağıda görüldüğü gibi np. yazmamız gerekir.
np.array(a)

#Kütüphane fonksiyonlarını başına np gibi bir kütüphane etkiketi koymadan kullanmak istersek, kütüphaneyi aşağıdaki gibi import etmemiz gerekir.
from numpy import *

#numpy kütüphanesinin tüm fonksiyonları değil de sadece belirtilen fonksiyonu import etmek istersek import işlemini aşağıdaki gibi yapmalıyız. Aşağıda numpy kütüphanesinin array fonksiyonunu import eden kod satırı yazılmıştır.
from numpy import array
```

İmport işlemini tamamladıysak numpy fonksiyonlarını incelemeye başlayalım. Numpy kütüphanesinin en önemli öğesi “array”lerdir. Anlatım içerisinde array elemanlara öncelikle numpy dizisi diyeceğim. Sonra array olarak ifade edeceğim. İlerleyen süreçte tek boyutlu arrayleri vektör matris, çok boyutlu arrayleri matris diyerek ifade edebilirim.

<div class="sutunlar">

<div class="sutun">

`np.array()` : Bir numpy dizisi(array) oluşturur ve bir listeyi ya da tuple’ı numpy dizisine dönüştürür.

</div>

<div class="sutun">

```python
#Yeni bir numpy dizisi(array) oluşturalım;
a=np.array([1,2,3,4,5,6,7])

#Bir liste tanımlayalım ve bu listeyi numpy dizisine(array) dözüştürelim.
liste=[1,2,3,4,5,6,7,8]
a=np.array(liste)
a
Out[8]: array([1, 2, 3, 4, 5, 6, 7, 8])

#Bir tuple tanımlayalım ve bu listeyi numpy dizisine(array) dözüştürelim.
tuple=(1,2,3,4,5,6,7,8,9)
a=np.array(tuple)
a
Out[11]: array([1, 2, 3, 4, 5, 6, 7, 8, 9])
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

Liste, tuple, array dönüşümleri :

</div>

<div class="sutun">

```python
#Bir array'i list() fonksiyonu ile bir listeye dönüştürelim;
a=np.array([1,3,5])
a
Out[35]: array([1, 3, 5])
list(a)
Out[36]: [1, 3, 5]

#Çok boyutlu bir array'i listeye dönüştürelim. Bu işlemi aşağıdaki 2x3 boyutlu a isimli array eleman için yapalım;
a=np.array([[1, 2, 4],[3, 5, 7]])
list(a)
Out[72]: [array([1, 2, 4]), array([3, 5, 7])]
#Çok boyutlu bir array, listeye dönüştürülürse, ilgili liste array elemanlardan oluşan bir iç içe liste olur.

#Bir listeyi array() fonksiyonu ile bir array'e dönüştürelim;
a=[5,8,6]
np.array(a)
Out[39]: array([5, 8, 6])

#Bir iç içe listeyi array'e dönüştürelim;
a=[[1,2,4],[3,5,7]]
np.array(a)
Out[43]: 
array([[1, 2, 4],
       [3, 5, 7]])

### Eleman sayıları farklı olan iç içe listeler array'e dönüştürülemez!! Bunu şöyle düşünebiliriz. 3x2 boyutunda bir matriste tüm satırlar 2 elemanlı, tüm sütunlar 3 elemanlı olmak zorundadır. Satırın birinde 2, diğerinde 3 eleman bulunamaz.
#Şimdi farkı eleman sayılarına sahip bir iç içe listeyi array'e dönüştürmeye çalışalım, bakalım python nasıl bir çıktı verecek.
a=[[1,2,4,6],[3,5,7]]
np.array(a)
<ipython-input-45-103c848ebb38>:1: VisibleDeprecationWarning: Creating an ndarray from ragged nested sequences (which is a list-or-tuple of lists-or-tuples-or ndarrays with different lengths or shapes) is deprecated. If you meant to do this, you must specify 'dtype=object' when creating the ndarray.
#Yukarıda görüldüğü gibi Python söz konusu işlemi gerçekleştiremedi ve bir uyarı mesajı verdi.

#Bir tuple'ı array() fonksiyonu ile bir array'e dönüştürelim;
a=(4,8,7)
np.array(a)
Out[41]: array([4, 8, 7])

#Listelerde olduğu gibi farklı eleman sayılarına sahip içi içe tuple'lar da array'e dönüştürülemezler!
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`np.zeros()` : Belirtilen boyutta boş bir numpy dizisi oluşturur ve elemanlarının değeri 0 olur.

</div>

<div class="sutun">

```python
#Boyutu 3 olan bir array oluşturalım;
np.zeros(3)
Out[13]: array([0., 0., 0.])

#Boyutu 3x2 olan bir array oluşturalım;
np.zeros((3,2))
Out[15]: 
array([[0., 0.],
       [0., 0.],
       [0., 0.]])
#3x2 boyutundaki array'i 3 satırlı ve 2 sütunlu bir matrisi gibi düşünebiliriz.

a=np.array([[3, 2, 1],
		       [1, 1, 1]])
np.zeros_like(a)
Out[25]: 
array([[0, 0, 0],
       [0, 0, 0]])
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`np.zeros_like()` : Belirtilen bir array ile aynı boyutta, değerleri 0 olan bir array oluşturur.

</div>

<div class="sutun">

```python
#3x2 boyutunda a ismimli bir array tanımlayalım.
a=np.array([[3, 2, 1],
		       [1, 1, 1]])

#a ile aynı boyuta sahip bir 0 matrisi oluşturalım.
np.zeros_like(a)
Out[25]: 
array([[0, 0, 0],
       [0, 0, 0]])
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`np.ones()` : Elemanlarının değeri 1 olan belirtilen boyutta bir array oluşturur.

</div>

<div class="sutun">

```python
np.ones(3)
Out[20]: array([1., 1., 1.])

np.ones((3,2))
Out[21]: 
array([[1., 1.],
       [1., 1.],
       [1., 1.]])
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`np.full()` : Belirtilen değerde elemanlardan oluşan belirtilen boyutta bir array oluşturur.

</div>

<div class="sutun">

```python
#Tüm elemanlarının değeri 7 olan 2x2 boyutunda bir array oluşturalım.
np.full((2,2),7)
Out[74]: 
array([[7, 7],
       [7, 7]])
```

</div>

</div>

<div class="sutunlar">

<div class="sutun">

`np.linspace()` : Belirtilen bir başlangıç noktasından belirtilen bir bitiş noktasına kadar belirtilen sayıda elemandan oluşan bir vektör matris(array) oluşturur.

</div>

<div class="sutun">

```python
#2'den başalayıp 10'da biten 5 elemanlı eşit aralıklı bir vektör matris oluşralım
np.linspace(2,10,5)
Out[33]: array([ 2.,  4.,  6.,  8., 10.])
```

</div>

</div>

**Vektör İşlemler**

Python’ın varsayılan fonksiyonları kullanılarak bazı döngüler yardımıyla yapılabilecek işlemler, numpy’daki vektör yapısı ile çok hızlı bir şekilde gerçekleştirilebilir. Aşağıda bunun bir örneği verilmiştir.

```python
#Bir liste ve bir array tanımlayalım;
a=[1,3,5,7,9,11,13]
b=np.array([1,3,5,7,9,11,13])
#Amacımız sırasıyla a listesinin ve b array'inin tüm elemanlarının karelerinden oluşan bir c listesi ya da array'i elde etmek.

#Bu işlemin python varsayılan fonksiyonları ile gerçekleştirilmesi;
c=[]
for i in a:
    c.append(i**2)
print(c)
	##RUN:
	[1, 9, 25, 49, 81, 121, 169]

#Bu işlemin numpy kütüphanesi ile gerçekleştirilmesi (Bu kod, b bir array ise çalışır);
c=b**2
print(c)
	##RUN:
	[  1   9  25  49  81 121 169]
```

17.12.2021 8.Ders Notları

numpy ve matplotlib.pyplot kütüphanesini indirdik.

vektörel veri ile scaler verinin farkı nedir bunu üzerinde durduk

grafik çizdik

plt.xlabel

plt.ylabel

plt.legend

plt.title

plt.show()

plt.savefig

copy metodu (array kopyalama)

d=np.zeros(c.shape,c.dtype)

ndim ifadesi

dtype ifadesi

np.asarray()

a\[1,2,5\] a array elemanın 1 2 ve 5 indexli elemanlarını array olarak döndürür

1,2,5 yerine range fonksiyonu da girebilirdik

isinstance

a.shape

a.size

len(a)

numpy ile matris işlemleri (transpoz vs.)

arrayin içinden i,j değerlerini girerek istediğimiz değerleri çekmek

24.12.2021 9.Ders Notları

pandas kütüphanesini hocanın datası ile inceledik

21.01.2022 Ders Notları

İlk başta ağırlıklar için başlangıç ağırlık katsayıları -2,4/girdi nöron sayısı ile 2,4/girdi nöron sayısı arasında yada -1 ile 1 arasında ya da 0 ile 1 arasında seçilir. random verilmesi iyi olur.

Feet forward Backpropagation yönteminde tüm nöronlar birbirirlerine bağlanır.

başladığın fonksiyonla devam etmen daha faydalı olur. Kütüphanede farklı aktivasyon fonksiyonları seçilemiyor.

20 iterasyon 4 satır kaç epoch oluşur.
