# Tolga Tüyel — Sanatçı Sitesi

## GitHub yükleme

Bu ZIP içindeki `package.json`, `package-lock.json`, `astro.config.mjs`,
`src/`, `public/`, `scripts/`, `tests/`, `.github/` ve gizli yapılandırma
dosyalarını mevcut deponun **kök dizinine** yerleştirin.

Eski, iç içe bulunan `TolgaTuyel-main/` klasörünü artık kullanılmadığından
emin olduktan sonra depodan kaldırın. GitHub'ın web yükleme ekranı eski
dosyaları kendiliğinden silmez. Var olan hosting ve alan adı ayarlarını koruyun.

## Derleme ve test

Node.js 24.24.0 ile doğrulanmıştır. `.node-version` ve `.nvmrc` aynı sürümü seçer.
Node 24 LTS kullanın.

```bash
npm ci
npm test
npm run build
npm run verify:dist
npm run preview
```

`npm run dev` ile yerel geliştirme sunucusunu açabilirsiniz.
GitHub Actions içindeki Verify Astro site iş akışı otomatik olarak derleme ve
test gerçekleştirir; mevcut yayın sistemine müdahale etmez.

## Hosting

**Cloudflare Pages veya Astro destekli başka bir Git tabanlı hosting** kullanıyorsanız:

- Production branch: `main` (deponuzun gerçek yayın dalı farklıysa onu seçin).
- Root directory: depo kökü; iç içe TolgaTuyel-main klasörü değil.
- Build command: `npm run build`
- Output/publish directory: `dist`
- Node version: 24.24.0 (hosting panosunda gerekirse NODE_VERSION olarak belirtin).

Cloudflare Pages: https://developers.cloudflare.com/pages/configuration/build-configuration/

**GitHub Pages ile doğrudan yayınlıyorsanız:** Astro kaynak dosyalarını doğrudan
branch üzerinden yayınlamak yeterli değildir. GitHub Actions tabanlı Pages
dağıtımı kurmanız ve `dist` klasörünü yayınlamanız gerekir. Bu paket mevcut
hosting hizmeti bilinmediği için yeni bir otomatik deploy sistemi kurmaz.
Özel alan adı `tolgatuyel.com` için `site` ayarı korunmuştur; yalnızca
github.io altında bir depo alt yolunda yayınlanacaksa Astro base ve varlık
yolları ayrıca uyarlanmalıdır.

Astro GitHub Pages: https://docs.astro.build/en/guides/deploy/github/

Özel alan adının DNS veya SSL ayarlarını değiştirmeden önce hosting panelinde
son dağıtımın başarılı olup olmadığını kontrol edin.

## Galeri

Fotoğraflar `public/images/gallery/` klasöründedir. Önceki fotoğraflar ve yeni
altı fotoğraf korunmuştur. Otomatik hareket her iki uçta yön değiştirir;
oklarla veya dokunmatik kaydırmayla elle gezinilebilir. Otomatik kaydırma
duraklatılabilir ve azaltılmış hareket tercihi olan cihazlarda varsayılan
olarak kapalıdır. Fotoğraflar WebP ve JPEG olarak sunulur.

## Bağımlılıklar

Astro ve simple-icons sürümleri sabitlenmiştir. npm ci, package-lock.json
dosyasındaki bağımlılık ağacını aynen kurar. Güvenlik denetimi npm audit ile
tekrar çalıştırılabilir. Son denetimde yüksek/kritik uyarı bulunmadı;
SVG derleme zincirinde dört orta düzey bağımlılık uyarısı kaldı.
