# 🚀 Polymarket Tracker - Kurulum ve Kullanım Kılavuzu

## 📋 Gereksinimler

Bu projeyi çalıştırmak için:
- **Node.js** (v18 veya üzeri)
- **npm** (Node.js ile birlikte gelir)

## 1️⃣ Node.js Kurulumu

### macOS için:

#### Yöntem 1: Homebrew ile (Önerilen)
```bash
# Homebrew kurulu değilse önce onu kurun:
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Sonra Node.js'i kurun:
brew install node

# Kurulumu kontrol edin:
node --version
npm --version
```

#### Yöntem 2: Resmi İndirme
1. https://nodejs.org/en adresine gidin
2. "LTS" sürümünü indirin (Önerilen)
3. İndirilen .pkg dosyasını çalıştırın ve kurulum adımlarını takip edin

#### Yöntem 3: nvm ile (Gelişmiş Kullanıcılar)
```bash
# nvm (Node Version Manager) kurun:
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Terminal'i yeniden başlatın veya:
source ~/.zshrc  # veya source ~/.bash_profile

# Node.js LTS sürümünü kurun:
nvm install --lts
nvm use --lts
```

## 2️⃣ Proje Kurulumu

Terminal'i açın ve proje klasörüne gidin:

```bash
cd /Users/fozkul/solstice-calculator
```

### Bağımlılıkları Yükleyin

```bash
npm install
```

Bu komut şu paketleri yükleyecek:
- `axios` - HTTP istekleri için
- `dotenv` - Ortam değişkenleri için
- `node-cron` - Zamanlanmış görevler için

## 3️⃣ Konfigürasyon

### .env Dosyasını Düzenleyin

`.env` dosyasını açın ve takip etmek istediğiniz wallet adreslerini ekleyin:

```env
# Örnek wallet adresleri (bunları gerçek adreslerle değiştirin)
TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e,0x8888888888888888888888888888888888888888

# Minimum kazanç oranı
MIN_WIN_RATE=60

# Minimum işlem sayısı
MIN_TRADES=10

# Kontrol sıklığı (dakika)
CHECK_INTERVAL=15
```

### Başarılı Trader Adresleri Nasıl Bulunur?

1. **Polymarket.com'u ziyaret edin**
   - Ana sayfada trending marketlere bakın
   - Büyük hacimli işlemleri inceleyin

2. **Polymarket Leaderboard** (varsa)
   - Top trader'ların profillerine gidin
   - URL'den wallet adresini kopyalayın

3. **Etherscan/Polygonscan**
   - Polymarket contract'larına gelen büyük işlemleri inceleyin
   - Aktif trader'ların adreslerini not edin

4. **Twitter/Discord**
   - Başarılı trader'ları takip edin
   - Paylaştıkları stratejileri ve adreslerini not alın

## 4️⃣ Uygulamayı Çalıştırma

### Komutlar

#### 🔄 Otomatik Takip Modu (Sürekli Çalışır)
```bash
node src/index.js track
```

Bu mod:
- Her 15 dakikada (veya .env'de belirtilen sürede) wallet'ları kontrol eder
- Yeni işlemleri tespit eder
- Değişiklikleri bildirir
- `Ctrl+C` ile durdurulana kadar çalışır

#### 🔍 Tek Wallet Analizi
```bash
node src/index.js analyze 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

Bu mod:
- Belirtilen wallet'ın detaylı analizini yapar
- Win rate, PnL, işlem sayısı gösterir
- Son 10 işlemi listeler

#### 📊 Karşılaştırmalı Analiz
```bash
node src/index.js compare
```

Bu mod:
- .env'deki tüm wallet'ları karşılaştırır
- Leaderboard formatında sıralama yapar
- En başarılı trader'ları gösterir

#### 📜 Son İşlemleri Görüntüle
```bash
node src/index.js recent 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

Bu mod:
- Belirtilen wallet'ın son 20 işlemini gösterir
- Detaylı işlem bilgileri (tarih, market, fiyat, miktar)

#### 📄 Detaylı Rapor Oluştur
```bash
node src/index.js report
```

Bu mod:
- Tüm wallet'ların detaylı raporunu oluşturur
- JSON dosyası olarak `data/` klasörüne kaydeder

## 5️⃣ İlk Kullanım - Hızlı Test

### Test Wallet ile Başlayın

```bash
# Önce tek bir wallet'ı test edin (örnek adres):
node src/index.js analyze 0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

Eğer bu çalışırsa, API bağlantısı başarılı demektir!

### .env'e Ekleyin

Çalışan bir wallet adresini `.env` dosyasına ekleyin:

```env
TRACKED_WALLETS=0x742d35Cc6634C0532925a3b844Bc454e4438f44e
```

### Otomatik Takibi Başlatın

```bash
node src/index.js track
```

## 6️⃣ Telegram Bildirimleri (Opsiyonel)

### Telegram Bot Oluşturma

1. Telegram'da [@BotFather](https://t.me/botfather) ile konuşun
2. `/newbot` komutunu gönderin
3. Bot için isim verin (örn: "Polymarket Tracker Bot")
4. Username verin (örn: "my_polymarket_bot")
5. Size verilen **token**'ı kopyalayın

### Chat ID Bulma

1. [@userinfobot](https://t.me/userinfobot) ile konuşun
2. Size verilen **ID**'yi kopyalayın

### .env'e Ekleyin

```env
TELEGRAM_BOT_TOKEN=123456789:ABCdefGHIjklMNOpqrsTUVwxyz
TELEGRAM_CHAT_ID=987654321
```

## 7️⃣ Sorun Giderme

### "npm: command not found"
➡️ Node.js kurulu değil. Yukarıdaki Node.js kurulum adımlarını takip edin.

### "Cannot find module..."
➡️ Bağımlılıkları yükleyin: `npm install`

### "No wallet addresses found"
➡️ `.env` dosyasında `TRACKED_WALLETS` değişkenini kontrol edin

### API hatası alıyorum
➡️ İnternet bağlantınızı kontrol edin
➡️ Polymarket API'nin çalışır durumda olduğunu kontrol edin
➡️ Rate limit'e takılmış olabilirsiniz, birkaç dakika bekleyin

### Veri gelmiyor
➡️ Wallet adresi doğru mu kontrol edin
➡️ Wallet'ta işlem var mı kontrol edin (yeni hesaplar boş olabilir)

## 8️⃣ İleri Seviye Kullanım

### Arka Planda Çalıştırma (macOS/Linux)

```bash
# nohup ile:
nohup node src/index.js track > tracker.log 2>&1 &

# Çalışan process'i görmek için:
ps aux | grep node

# Durdurmak için:
pkill -f "node src/index.js"
```

### PM2 ile (Önerilen - Production)

```bash
# PM2'yi global olarak kurun:
npm install -g pm2

# Tracker'ı başlatın:
pm2 start src/index.js --name polymarket-tracker -- track

# Durumu kontrol edin:
pm2 status

# Logları görüntüleyin:
pm2 logs polymarket-tracker

# Yeniden başlatın:
pm2 restart polymarket-tracker

# Durdurun:
pm2 stop polymarket-tracker
```

## 9️⃣ Veri Dosyaları

Uygulama `data/` klasöründe şu dosyaları oluşturur:

- `tracker_data.json` - Mevcut takip verileri
- `report_[timestamp].json` - Detaylı raporlar

Bu dosyaları periyodik olarak yedekleyin!

## 🔟 Güvenlik İpuçları

✅ `.env` dosyanızı asla paylaşmayın
✅ `.env` dosyasını git'e commit etmeyin (zaten .gitignore'da)
✅ Telegram bot token'ınızı kimseyle paylaşmayın
✅ Sadece güvendiğiniz wallet adreslerini takip edin
✅ API rate limit'lerine dikkat edin

## ❓ Yardım

Sorun yaşarsanız:
1. Bu dosyayı baştan okuyun
2. Hata mesajını Google'da arayın
3. GitHub'da issue açın
4. README.md'deki kaynakları kontrol edin

---

**Başarılar! 🚀**
