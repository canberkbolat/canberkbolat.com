# İklim'in canlı sesi (Ses 2)

Yapay zekânın yazdığı cümleleri tarayıcıda, sunucuya gerek olmadan seslendirir. Dosyalar ilk kullanımda indirilir ve tarayıcıda saklanır.

- Ses modeli: Supertonic 3, Supertone Inc., OpenRAIL-M lisansı: https://huggingface.co/Supertone/supertonic-3/blob/main/LICENSE (buradaki kullanım kısıtlamaları bu kopya için de geçerlidir). Örnek kodu MIT lisanslıdır (`LISANS-supertonic-kod-MIT.txt`). Üretilen sesin yapay zekâ ürünü olduğu sayfada belirtilir. Dosyalar parçalara bölünmüş, konuşmacı dosyası tek sese indirilmiştir; başka değişiklik yoktur.
- ONNX Runtime Web, Microsoft, MIT lisansı: https://github.com/microsoft/onnxruntime
- Rubber Band Library (rubberband-wasm 3.3.0), GPL v2 (`LISANS-rubberband-GPLv2.txt`). Kaynak kodu: https://github.com/breakfastquay/rubberband ve https://github.com/Daninet/rubberband-wasm
- `../ses2.js`: bu parçaları birleştiren kod.
