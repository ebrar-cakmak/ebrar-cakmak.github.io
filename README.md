# ebrar-site

Kişisel akademik site. Düz HTML/CSS/JS; derleme adımı yok, GitHub Pages'te olduğu gibi çalışır.

## Yayınlama (bir kere)

1. github.com'da hesap aç. Kullanıcı adın sitenin adresi olacak: `kullaniciadi.github.io`.
2. **New repository** → adı tam olarak `kullaniciadi.github.io` → **Public** → Create.
3. **uploading an existing file** linkine tıkla, bu klasörün *içindekileri* sürükle bırak
   (`index.html` en üst seviyede olmalı) → **Commit changes**.
4. **Settings → Pages** → Source: *Deploy from a branch*, Branch: `main`, klasör `/ (root)` → Save.
5. 1–2 dakika sonra site `https://kullaniciadi.github.io` adresinde.

Telefondan klasör yüklemek zor; bu adımı bir bilgisayardan yapmak en kolayı.

## Düzenleme

- **Bütün yazılar, linkler, yerler, fotoğraflar:** `assets/content.js`. Başka dosyaya dokunman gerekmez.
- `"TODO..."` ile başlayan değerler sitede sarı kesik çizgili kutu olarak görünür; doldurdukça kaybolur.
- Boş bırakılan değer (`""`) o satırı gizler.
- **CV:** Sitede bilerek yok. İleride eklemek istersen `cv.pdf` dosyasını ana klasöre koy, `content.js` içinde `cv: "cv.pdf"` yaz.
- **Arama motorları:** `index.html` içindeki `<meta name="robots" content="noindex, nofollow">` satırı siteyi Google'dan uzak tutar. Görünür olmasını istediğinde bu satırı sil.
- **Fotoğraf:** `photos/` klasörüne koy (uzun kenarı ~1600 px, 400 KB altı JPG idealdir),
  `content.js` içinde ilgili yere `{ src: "photos/dosya.jpg", caption: "..." }` ekle.
- **Ülke eklemek:** `travel.countries` listesine haritadaki adıyla ekle
  (ör. `"Czechia"`, `"United Kingdom"`, `"United States of America"`). Yanlış yazılan ad tarayıcı
  konsolunda uyarı verir.
- **Yeni şehir pini:** `travel.places` listesine `city`, `country`, `lat`, `lon`, `date`, `photos` ile ekle.

## Dosyalar

```
index.html          sayfa iskeleti
assets/content.js   ← içerik (burayı düzenle)
assets/app.js       sekmeler, harita, galeri
assets/style.css    tasarım
assets/world.js     dünya haritası (Natural Earth, kamu malı)
assets/fonts/       fontlar (SIL Open Font License)
photos/             fotoğraflar
```
