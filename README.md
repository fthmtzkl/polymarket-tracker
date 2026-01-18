# 📊 Polymarket Trader Tracker

Polymarket üzerinde başarılı trader'ları takip eden, işlem geçmişlerini analiz eden ve kazanma alışkanlıklarını raporlayan otomatik araç.

## ✨ Özellikler

- 🎯 **Trader Takibi**: Belirli wallet adreslerini sürekli takip et
- 📈 **Performans Analizi**: Win rate, PnL, işlem hacmi analizi
- 🔔 **Gerçek Zamanlı Bildirimler**: Telegram/Discord bildirimleri
- 📊 **Detaylı Raporlama**: Karşılaştırmalı performans raporları
- 💰 **Kar/Zarar Hesaplama**: Realized ve unrealized PnL takibi
- 🔥 **En Çok İşlem Yapılan Marketler**: Hangi marketlerde aktif?
- ⚡ **GraphQL API**: Hızlı ve verimli veri çekme

## 🚀 Kurulum

### 1. Bağımlılıkları Yükle

```bash
npm install
```

### 2. Ortam Değişkenlerini Ayarla

`.env.example` dosyasını `.env` olarak kopyalayın:

```bash
cp .env.example .env
```

`.env` dosyasını düzenleyin ve takip etmek istediğiniz wallet adreslerini ekleyin:

```env
# Takip edilecek wallet adresleri (virgülle ayrılmış)
TRACKED_WALLETS=0x1234abcd...,0x5678efgh...,0x90ijklmn...

# Minimum kazanç oranı (%)
MIN_WIN_RATE=60

# Minimum işlem sayısı
MIN_TRADES=10

# Kontrol sıklığı (dakika)
CHECK_INTERVAL=15

# Telegram bildirimleri (opsiyonel)
TELEGRAM_BOT_TOKEN=your_bot_token
TELEGRAM_CHAT_ID=your_chat_id

# Discord webhook (opsiyonel)
DISCORD_WEBHOOK_URL=your_webhook_url
```

## 📖 Kullanım

### Otomatik Takip Modu

Belirlenen aralıklarla tüm wallet'ları otomatik kontrol eder:

```bash
npm start track
```

veya

```bash
node src/index.js track
```

### Tek Wallet Analizi

Belirli bir wallet'ı detaylı analiz et:

```bash
node src/index.js analyze 0x1234abcd...
```

### Karşılaştırmalı Rapor

.env'deki tüm wallet'ları karşılaştır:

```bash
node src/index.js compare
```

### Detaylı Rapor Oluştur

Tüm wallet'ların detaylı analizini JSON olarak kaydet:

```bash
node src/index.js report
```

### Son İşlemleri Görüntüle

Bir wallet'ın son 20 işlemini listele:

```bash
node src/index.js recent 0x1234abcd...
```

## 📊 Çıktı Örnekleri

### Trader Analizi

```
═══════════════════════════════════════════════════════════
👤 Trader: 0x1234abcd...
═══════════════════════════════════════════════════════════
📈 Performance: Profitable
🎯 Total Trades: 156
✅ Win Rate: 68.59%
💰 Avg Profit/Trade: $12.45
📊 Total Volume: $45,678.90

💵 PnL Summary:
  Realized PnL: $2,345.67
  Unrealized PnL: $890.12
  Net PnL: $3,235.79

🔥 Most Traded Markets:
  1. Market 0xabc123... (23 trades)
  2. Market 0xdef456... (19 trades)
  3. Market 0xghi789... (15 trades)
```

### Trader Leaderboard

```
╔═══════════════════════════════════════════════════════════════════════════╗
║                         🏆 TRADER LEADERBOARD 🏆                          ║
╚═══════════════════════════════════════════════════════════════════════════╝

Rank | Wallet (short)    | Trades | Win Rate | Net PnL      | Performance
─────┼───────────────────┼────────┼──────────┼──────────────┼─────────────
1    | 0x1234...abcd     | 156    | 68.5%    | $3,235.79    | Profitable
2    | 0x5678...efgh     | 203    | 64.2%    | $2,890.45    | Profitable
3    | 0x90ab...ijkl     | 89     | 71.9%    | $1,456.23    | Profitable
```

## 🔧 API Referansları

### Polymarket CLOB API

```javascript
// Trade geçmişi
await client.getUserTrades(walletAddress);

// Market bilgisi
await client.getMarketInfo(marketId);
```

### GraphQL Subgraphs

```javascript
// Pozisyonlar
await client.getUserPositions(walletAddress);

// PnL verileri
await client.getUserPnL(walletAddress);

// Aktivite geçmişi
await client.getUserActivity(walletAddress);
```

## 🎓 Başarılı Trader Bulma İpuçları

1. **Yüksek Win Rate**: %60+ win rate'e sahip trader'ları arayın
2. **Tutarlı Hacim**: Düzenli işlem yapan hesapları tercih edin
3. **Pozitif PnL**: Net kar eden trader'ları takip edin
4. **Aktif Pozisyonlar**: Güncel piyasada pozisyonu olanlar
5. **Çeşitli Marketler**: Tek markete odaklanmayan hesaplar

## 📂 Proje Yapısı

```
polymarket-tracker/
├── src/
│   ├── api/
│   │   └── polymarketClient.js    # Polymarket API client
│   ├── services/
│   │   └── notificationService.js # Bildirim servisi
│   ├── analyzer.js                # Trader analiz motoru
│   ├── tracker.js                 # Otomatik takip sistemi
│   └── index.js                   # Ana uygulama
├── data/                          # Veriler ve raporlar
├── .env.example                   # Örnek konfigürasyon
├── package.json
└── README.md
```

## 🔐 Güvenlik Notları

- API key'lerinizi asla paylaşmayın
- `.env` dosyasını git'e commit etmeyin
- Public RPC endpoint'leri rate limit'e tabi olabilir
- Telegram bot token'ınızı güvende tutun

## 🚨 Önemli Uyarılar

1. Bu araç sadece bilgilendirme amaçlıdır
2. Finansal tavsiye değildir (DYOR - Do Your Own Research)
3. Geçmiş performans gelecek performansı garanti etmez
4. Risk yönetimini unutmayın
5. API rate limit'lerine dikkat edin

## 🛠️ Gelişmiş Özellikler

### Telegram Bildirimleri

Telegram bot oluşturun (@BotFather) ve token'ı `.env`'e ekleyin:

```env
TELEGRAM_BOT_TOKEN=123456:ABC-DEF...
TELEGRAM_CHAT_ID=987654321
```

### Discord Webhook

Discord kanalınızda webhook oluşturun ve URL'yi ekleyin:

```env
DISCORD_WEBHOOK_URL=https://discord.com/api/webhooks/...
```

## 📈 Gelecek Özellikler

- [ ] Machine learning ile kazanma tahmini
- [ ] Copy trading önerileri
- [ ] Web dashboard
- [ ] Mobil uygulama
- [ ] Daha fazla exchange desteği
- [ ] Otomatik copy trading

## 🤝 Katkıda Bulunma

Pull request'ler memnuniyetle karşılanır! Büyük değişiklikler için önce issue açın.

## 📝 Lisans

MIT License - Özgürce kullanın, geliştirin ve paylaşın.

## 🔗 Kaynaklar

- [Polymarket CLOB API Docs](https://docs.polymarket.com/developers/CLOB/introduction)
- [Polymarket GraphQL Subgraphs](https://thegraph.com/docs/en/subgraphs/guides/polymarket/)
- [Developer Quickstart](https://docs.polymarket.com/quickstart/overview)

---

**Not**: Bu proje Polymarket ile resmi olarak ilişkili değildir. Topluluk tarafından geliştirilmiş bir araçtır.
