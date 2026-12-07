# Yıldıray Öcal — Kişisel Web Sitesi

Statik (sunucu gerektirmeyen) kişisel site: HTML + CSS + saf JavaScript.
Derleme, framework veya veritabanı yok; dosyaları herhangi bir statik barındırmaya yüklemek yeterli.

## Klasör yapısı

```
index.html                 → sayfa iskeleti
assets/js/data.js          → TÜM İÇERİK (TR + EN) — güncellemeler buradan
assets/js/main.js          → dil değiştirme, animasyonlar, menü
assets/css/style.css       → tasarım
assets/css/fonts.css       → yerel fontlar
assets/fonts/              → Fraunces + IBM Plex (woff2)
assets/files/Yildiray_Ocal_CV.pdf → "CV'yi indir" butonunun dosyası
assets/favicon.svg         → sekme ikonu
.nojekyll                  → GitHub Pages için (dokunmayın)
```

---

## 1. Bilgisayarda önizleme

Klasörü açıp `index.html` dosyasına çift tıklamanız yeterli.
Ya da bir terminalde:

```bash
cd yildirayocal-site
python3 -m http.server 8000
# tarayıcıda: http://localhost:8000
```

## 2. Yayına alma — GitHub Pages (önerilen, ücretsiz)

Adresiniz **https://yildirayocal.github.io** olur.

### Yol A — Tarayıcıdan (terminal gerekmez)
1. github.com'a giriş yapın → sağ üstte **+** → **New repository**.
2. Repository name: **`yildirayocal.github.io`** (tam olarak böyle olmalı), **Public** seçin → **Create repository**.
3. Açılan sayfada **uploading an existing file** bağlantısına tıklayın.
4. ZIP'i açtığınız klasörün **içindeki** her şeyi (index.html, assets klasörü, README.md) sürükleyip bırakın → **Commit changes**.
   - `.nojekyll` gizli dosya olduğu için görünmeyebilir; sorun değil, site onsuz da çalışır.
5. **Settings → Pages** → *Source*: **Deploy from a branch**, *Branch*: **main** / **(root)** → **Save**.
6. 1–2 dakika sonra https://yildirayocal.github.io adresinde site yayında.

### Yol B — Terminal ile
```bash
cd yildirayocal-site
git init
git add .
git commit -m "Kişisel site ilk sürüm"
git branch -M main
git remote add origin https://github.com/yildirayocal/yildirayocal.github.io.git
git push -u origin main
```
Ardından Yol A'daki 5. adım (Settings → Pages).

## 3. Alternatif — Netlify (30 saniye)
1. https://app.netlify.com/drop adresine gidin.
2. Site klasörünü sürükleyip bırakın. Anında `xxx.netlify.app` adresi verir.
3. Ücretsiz hesap açarsanız adresi `yildirayocal.netlify.app` gibi değiştirebilirsiniz.

## 4. Kendi alan adınız (isteğe bağlı)
Örn. `yildirayocal.com` aldıysanız (Natro, GoDaddy, Namecheap, Cloudflare…):

**GitHub Pages için**
1. Repo → Settings → Pages → *Custom domain* alanına `yildirayocal.com` yazıp kaydedin.
2. Alan adı sağlayıcınızın DNS panelinde:
   - `A` kayıtları (@): `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` kaydı (www): `yildirayocal.github.io`
3. DNS yayılınca (birkaç dakika – 24 saat) **Enforce HTTPS** kutusunu işaretleyin.

## 5. İçeriği güncelleme
Hepsi `assets/js/data.js` içinde. Örnekler:

- **Yeni Medium yazısı:** `posts` listesinin en üstüne ekleyin
  ```js
  { title: "Yazı başlığı", date: "2027-01-15", topic: "DevOps", url: "https://medium.com/@yildirayocal/..." },
  ```
- **Yeni sertifika:** `certs` listesine `{ name: "...", by: "...", date: "2027-01" }` ekleyin.
  Öne çıksın istiyorsanız sonuna `highlight: true` ekleyin.
- **Yeni proje:** `projects` listesine bir öğe ekleyin. `kind` değeri: `devops`, `ml`, `data`, `web`, `embedded`.
- **CV güncellendiğinde:** yeni PDF'i `assets/files/Yildiray_Ocal_CV.pdf` adıyla değiştirin.
- **İstatistik kutuları:** `stats` bölümündeki sayıları güncelleyin.

Kaydedip GitHub'a tekrar yükleyin (tarayıcıdan: dosyayı açıp ✏️ ile düzenle veya *Add file → Upload files*; terminalden: `git add . && git commit -m "güncelleme" && git push`). 1 dakika içinde site güncellenir.

## 6. Son kontroller
- [ ] Telefonda açıp menüyü ve TR/EN düğmesini deneyin.
- [ ] "CV'yi indir" butonunu deneyin.
- [ ] Site adresini LinkedIn profilinize (*İletişim bilgileri → Web sitesi*), GitHub profilinize (*Edit profile → Website*) ve Medium biyografinize ekleyin.
- [ ] İsterseniz Google Search Console'a siteyi ekleyip "Yıldıray Öcal" aramalarında çıkmasını hızlandırın.

## Notlar
- Site, ziyaretçinin tarayıcı diline göre Türkçe veya İngilizce açılır; seçim hatırlanır.
- Hareket azaltma tercihi olan kullanıcılarda animasyonlar kapanır.
- Dış servise bağımlılık yoktur; fontlar dahil her şey sitenin içindedir.
