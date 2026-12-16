# Staj ve İş İlanı Panosu

* **Geliştirici:** Gözde Ece Özdemir
* **Canlı Site (GitHub Pages):** https://gozdeece.github.io/webtek-ilan-panosu/

## Proje Adımları Özeti

* **Adım 0 (Depo ve Yayın):** `webtek-ilan-panosu` adında herkese açık bir GitHub deposu oluşturdum, yerel bilgisayarıma klonladım ve GitHub Pages üzerinden yayına aldım.
* **Adım 1 (Anlamsal İskelet):** Sayfanın ana yapısını `header`, `nav`, `main`, `section` ve `footer` gibi anlamsal HTML5 etiketleriyle kurdum.
* **Adım 2 (Başvuru Formu):** Zorunlu alanlar, e-posta, URL ve `pattern` ile telefon numarası doğrulaması içeren başvuru formunu oluşturup `form.js` ile sayfa yenilenmeden gönderim bildirimini ekledim.
* **Adım 3 (Tema):** `stil.css` dosyasında öğrenci numaramdan hesaplanan `--ton: 68` özel değişkenini tanımlayarak sayfanın renk temasını oluşturdum.
* **Adım 4 (Duyarlı Izgara):** İlan kartlarının mobil ekranlarda tek sütun, geniş ekranlarda çok sütunlu dizilmesi için CSS Grid (`auto-fit` ve `minmax`) kullandım.
* **Adım 5 (Veriden İlan Üretme):** `fetch` ile `ilanlar.json` dosyasındaki ilanları çekip DOM üzerinde kart olarak oluşturdum ve iki yeni kurgu ilan ekledim.
* **Adım 6 (Süzgeç ve Arama):** Alana göre seçim kutusu (`#alan`) ve metin arama kutusu (`#arama`) ekleyerek ilanların eşzamanlı filtrelenmesini sağladım.
* **Adım 7 (Başvuracaklarım):** İlan kartlarına ekle/çıkar düğmeleri ekleyerek seçilen ilan ID'lerini `localStorage` üzerinde kalıcı olarak sakladım ve sayacı güncelledim.
* **Adım 8 (ES Modülleri):** Veri çekme işlevini `veri.js` dosyasına ayırıp `export` ettim ve `app.js` içerisinden `import` ile modüler yapıya geçirdim.

## Yapay Zekâ Kullanımı

Geliştirme sürecinde adımların anlaşılması, hata ayıklama (DevTools incelemeleri) ve ES modülleri ile JavaScript yapılarının kurgulanması aşamalarında yapay zekâ rehberliğinden yararlandım; yazılan kodları Live Server üzerinde test ederek doğruladım.