# 🚀 Ücretsiz Deployment Kılavuzu

Bu kılavuz, Polymarket Tracker uygulamanızı ücretsiz olarak deploy etmeniz için 3 farklı platform seçeneği sunar.

## 📋 Deployment Öncesi Hazırlık

### 1. GitHub Repository Oluşturun

```bash
# Git repository'sini başlatın (eğer henüz başlatmadıysanız)
cd /Users/fozkul/solstice-calculator
git init

# Dosyaları ekleyin
git add .

# İlk commit
git commit -m "Initial commit - Polymarket Tracker"

# GitHub'da yeni bir repository oluşturun ve bağlayın
git remote add origin https://github.com/KULLANICI_ADINIZ/polymarket-tracker.git
git branch -M main
git push -u origin main
```

## 🎯 Seçenek 1: Vercel (ÖNERİLEN - EN KOLAY)

### Avantajları:
- ✅ Tamamen ücretsiz
- ✅ Otomatik HTTPS
- ✅ Global CDN
- ✅ Git push ile otomatik deploy
- ✅ Kolay ortam değişkenleri yönetimi

### Adımlar:

1. **Vercel'e Kaydolun**
   - https://vercel.com adresine gidin
   - GitHub hesabınızla giriş yapın

2. **Yeni Proje Oluşturun**
   - "Add New Project" butonuna tıklayın
   - GitHub'daki `polymarket-tracker` repository'nizi seçin
   - "Import" butonuna tıklayın

3. **Ortam Değişkenlerini Ayarlayın**
   - "Environment Variables" bölümüne gidin
   - Şu değişkenleri ekleyin:

   ```
   CLOB_API_URL=https://clob.polymarket.com
   GAMMA_API_URL=https://gamma-api.polymarket.com
   TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e,0xDIGER_WALLET
   MIN_WIN_RATE=60
   MIN_TRADES=10
   ```

4. **Deploy Edin**
   - "Deploy" butonuna tıklayın
   - 2-3 dakika içinde deploy tamamlanacak
   - Size verilen URL'yi ziyaret edin (örn: `polymarket-tracker.vercel.app`)

5. **Otomatik Deployment**
   - Artık her `git push` yaptığınızda otomatik olarak yeniden deploy edilecek!

### Vercel CLI ile Deploy (Alternatif):

```bash
# Vercel CLI'yi yükleyin
npm install -g vercel

# Login olun
vercel login

# Deploy edin
vercel

# Production'a deploy edin
vercel --prod
```

---

## 🎯 Seçenek 2: Render.com

### Avantajları:
- ✅ Ücretsiz tier (aylık 750 saat)
- ✅ Otomatik HTTPS
- ✅ Background worker desteği
- ✅ PostgreSQL database (ücretsiz)

### Adımlar:

1. **Render'a Kaydolun**
   - https://render.com adresine gidin
   - GitHub hesabınızla giriş yapın

2. **Yeni Web Service Oluşturun**
   - Dashboard'da "New +" butonuna tıklayın
   - "Web Service" seçin
   - GitHub repository'nizi bağlayın

3. **Konfigürasyonu Yapın**
   - **Name**: `polymarket-tracker`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm run server`
   - **Plan**: Free

4. **Ortam Değişkenlerini Ekleyin**
   - "Environment" sekmesine gidin
   - Şu değişkenleri ekleyin:

   ```
   CLOB_API_URL=https://clob.polymarket.com
   GAMMA_API_URL=https://gamma-api.polymarket.com
   TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
   MIN_WIN_RATE=60
   MIN_TRADES=10
   ```

5. **Deploy Edin**
   - "Create Web Service" butonuna tıklayın
   - Deploy tamamlandığında size bir URL verilecek

**Not**: Render'da ücretsiz plan 15 dakika aktif olmadığında uyku moduna geçer. İlk ziyarette 30-60 saniye bekleyebilirsiniz.

---

## 🎯 Seçenek 3: Railway.app

### Avantajları:
- ✅ $5 ücretsiz kredi (her ay)
- ✅ Çok kolay setup
- ✅ Otomatik HTTPS
- ✅ PostgreSQL, Redis desteği

### Adımlar:

1. **Railway'e Kaydolun**
   - https://railway.app adresine gidin
   - GitHub hesabınızla giriş yapın

2. **Yeni Proje Oluşturun**
   - "New Project" butonuna tıklayın
   - "Deploy from GitHub repo" seçin
   - Repository'nizi seçin

3. **Ortam Değişkenlerini Ekleyin**
   - Proje ayarlarından "Variables" sekmesine gidin
   - Şu değişkenleri ekleyin:

   ```
   CLOB_API_URL=https://clob.polymarket.com
   GAMMA_API_URL=https://gamma-api.polymarket.com
   TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
   MIN_WIN_RATE=60
   MIN_TRADES=10
   ```

4. **Deploy Ayarları**
   - "Settings" sekmesinden:
   - **Start Command**: `npm run server`
   - **Build Command**: `npm install`

5. **Public URL Alın**
   - "Settings" > "Networking" > "Generate Domain"
   - Size bir URL verilecek (örn: `polymarket-tracker.up.railway.app`)

---

## 🎯 Seçenek 4: Fly.io

### Avantajları:
- ✅ Ücretsiz tier (3 küçük VM)
- ✅ Global deployment
- ✅ Dokcer desteği

### Adımlar:

1. **Fly.io CLI Kurun**
   ```bash
   brew install flyctl
   # veya
   curl -L https://fly.io/install.sh | sh
   ```

2. **Login Olun**
   ```bash
   flyctl auth login
   ```

3. **Uygulama Oluşturun**
   ```bash
   cd /Users/fozkul/solstice-calculator
   flyctl launch
   ```

4. **Ortam Değişkenlerini Ayarlayın**
   ```bash
   flyctl secrets set CLOB_API_URL=https://clob.polymarket.com
   flyctl secrets set GAMMA_API_URL=https://gamma-api.polymarket.com
   flyctl secrets set TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
   ```

5. **Deploy Edin**
   ```bash
   flyctl deploy
   ```

---

## 📊 Platform Karşılaştırması

| Platform | Ücretsiz Limit | Sleep Mode | Setup Zorluğu | Önerilen |
|----------|---------------|------------|---------------|----------|
| **Vercel** | Unlimited | ❌ Yok | ⭐ Çok Kolay | ✅ #1 |
| **Render** | 750h/ay | ✅ 15 dk sonra | ⭐⭐ Kolay | ✅ #2 |
| **Railway** | $5 kredi | ❌ Yok | ⭐ Çok Kolay | ✅ #3 |
| **Fly.io** | 3 VM | ❌ Yok | ⭐⭐⭐ Orta | - |

---

## 🔧 Deployment Sonrası

### 1. Test Edin

Deployment tamamlandıktan sonra:

```bash
# Health check
curl https://YOUR-DOMAIN.vercel.app/api/health

# Wallet analizi test
curl -X POST https://YOUR-DOMAIN.vercel.app/api/analyze \
  -H "Content-Type: application/json" \
  -d '{"walletAddress":"0x742d35Cc6634C0532925a3b844Bc454e4438f44e"}'
```

### 2. Custom Domain Ekleyin (Opsiyonel)

**Vercel:**
- Settings > Domains > Add Domain
- DNS kayıtlarını güncelleyin

**Render:**
- Settings > Custom Domain
- DNS CNAME kaydı ekleyin

### 3. Analytics Ekleyin (Opsiyonel)

**Vercel Analytics:**
```bash
npm install @vercel/analytics
```

`public/index.html`'e ekleyin:
```html
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
```

---

## 🐛 Sorun Giderme

### "Module not found" Hatası

```bash
# package.json'da tüm dependencies olduğundan emin olun
npm install

# Git'e commit edin
git add .
git commit -m "Fix dependencies"
git push
```

### API Hataları

- Ortam değişkenlerinin doğru girildiğinden emin olun
- Polymarket API'nin erişilebilir olduğunu kontrol edin
- Deployment loglarını inceleyin

### Vercel'de:
```bash
vercel logs
```

### Render'da:
- Dashboard > Logs sekmesine gidin

### Railway'de:
- Deployment > Logs sekmesine gidin

---

## 📈 Sonraki Adımlar

1. ✅ Deploy edildi mi test edin
2. 📱 Mobil responsive kontrolü yapın
3. 🔐 Rate limiting ekleyin (opsiyonel)
4. 📊 Analytics ekleyin
5. 🎨 Custom domain bağlayın
6. 📢 Sosyal medyada paylaşın!

---

## 💡 Pro İpuçları

### 1. Environment Variables'ı Git'e Eklemeyin
`.env` dosyası `.gitignore`'da olmalı (zaten ekli)

### 2. Production Loglarını İzleyin
```bash
# Vercel
vercel logs --follow

# Render
# Dashboard'dan logs'a bakın
```

### 3. Otomatik Yeniden Deployment
Her `git push` ile otomatik deploy olacak. Feature branch kullanın:

```bash
git checkout -b feature/yeni-ozellik
# Değişiklikler yap
git push origin feature/yeni-ozellik
# Vercel otomatik preview URL oluşturur
```

### 4. Monitoring Ekleyin
- **UptimeRobot**: https://uptimerobot.com (ücretsiz uptime monitoring)
- **BetterStack**: https://betterstack.com (ücretsiz monitoring)

---

## 🎉 Tebrikler!

Uygulamanız artık canlıda!

**Örnek URL**: `https://polymarket-tracker.vercel.app`

Sorun yaşarsanız:
1. Deployment loglarını kontrol edin
2. GitHub Issues açın
3. Platform documentation'ına bakın

**Başarılar! 🚀**
