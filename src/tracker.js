import cron from 'node-cron';
import TraderAnalyzer from './analyzer.js';
import NotificationService from './services/notificationService.js';
import fs from 'fs/promises';
import path from 'path';

/**
 * Sürekli trader takip sistemi
 * Belirlenen aralıklarla trader'ları kontrol eder ve değişiklikleri bildirir
 */
class TraderTracker {
  constructor() {
    this.analyzer = new TraderAnalyzer();
    this.notifier = new NotificationService();
    this.dataDir = './data';
    this.trackedWallets = [];
    this.previousData = new Map();
  }

  /**
   * Tracker'ı başlatır
   */
  async initialize() {
    // Data klasörünü oluştur
    try {
      await fs.mkdir(this.dataDir, { recursive: true });
    } catch (error) {
      console.error('Data klasörü oluşturulamadı:', error.message);
    }

    // .env'den wallet adreslerini yükle
    this.loadTrackedWallets();

    // Önceki verileri yükle
    await this.loadPreviousData();

    console.log('🚀 Polymarket Tracker başlatıldı');
    console.log(`📊 Takip edilen wallet sayısı: ${this.trackedWallets.length}`);
    console.log(`⏰ Kontrol sıklığı: ${process.env.CHECK_INTERVAL || 15} dakika\n`);
  }

  /**
   * .env dosyasından wallet adreslerini yükler
   */
  loadTrackedWallets() {
    const walletsEnv = process.env.TRACKED_WALLETS || '';
    this.trackedWallets = walletsEnv
      .split(',')
      .map(w => w.trim())
      .filter(w => w.length > 0);

    if (this.trackedWallets.length === 0) {
      console.warn('⚠️  Uyarı: Takip edilecek wallet bulunamadı. .env dosyasını kontrol edin.');
    }
  }

  /**
   * Önceki takip verilerini diskten yükler
   */
  async loadPreviousData() {
    try {
      const dataFile = path.join(this.dataDir, 'tracker_data.json');
      const content = await fs.readFile(dataFile, 'utf-8');
      const data = JSON.parse(content);

      Object.entries(data).forEach(([wallet, info]) => {
        this.previousData.set(wallet, info);
      });

      console.log(`✅ Önceki veriler yüklendi: ${this.previousData.size} wallet`);
    } catch (error) {
      console.log('ℹ️  Önceki veri bulunamadı, yeni takip başlatılıyor...');
    }
  }

  /**
   * Mevcut verileri diske kaydeder
   */
  async saveCurrentData() {
    try {
      const dataFile = path.join(this.dataDir, 'tracker_data.json');
      const data = Object.fromEntries(this.previousData);
      await fs.writeFile(dataFile, JSON.stringify(data, null, 2));
    } catch (error) {
      console.error('Veri kaydedilemedi:', error.message);
    }
  }

  /**
   * Tüm tracked wallet'ları kontrol eder
   */
  async checkAllWallets() {
    console.log(`\n🔄 ${new Date().toLocaleString('tr-TR')} - Walletlar kontrol ediliyor...\n`);

    for (const wallet of this.trackedWallets) {
      await this.checkWallet(wallet);
    }

    // Verileri kaydet
    await this.saveCurrentData();

    console.log('✅ Kontrol tamamlandı\n');
  }

  /**
   * Tek bir wallet'ı kontrol eder ve değişiklikleri tespit eder
   * @param {string} walletAddress - Kontrol edilecek wallet
   */
  async checkWallet(walletAddress) {
    try {
      const analysis = await this.analyzer.analyzeTrader(walletAddress);
      const previous = this.previousData.get(walletAddress);

      // Önemli değişiklikleri tespit et
      const changes = this.detectChanges(previous, analysis);

      if (changes.hasChanges) {
        this.notifier.sendAlert(walletAddress, changes);
        this.printChanges(walletAddress, changes);
      }

      // Mevcut veriyi kaydet
      this.previousData.set(walletAddress, {
        totalTrades: analysis.totalTrades,
        netPnl: analysis.pnl?.netPnl || 0,
        winRate: analysis.winRate,
        lastChecked: new Date().toISOString(),
        performance: analysis.performance
      });

    } catch (error) {
      console.error(`❌ ${walletAddress} kontrol edilemedi:`, error.message);
    }
  }

  /**
   * Önceki ve şu anki durum arasındaki değişiklikleri tespit eder
   * @param {object} previous - Önceki durum
   * @param {object} current - Şu anki durum
   */
  detectChanges(previous, current) {
    const changes = {
      hasChanges: false,
      newTrades: 0,
      pnlChange: 0,
      winRateChange: 0,
      performanceChange: false
    };

    if (!previous) {
      // İlk kez takip ediliyor
      changes.hasChanges = true;
      changes.isNew = true;
      return changes;
    }

    // Yeni trade var mı?
    if (current.totalTrades > previous.totalTrades) {
      changes.hasChanges = true;
      changes.newTrades = current.totalTrades - previous.totalTrades;
    }

    // PnL değişimi
    const currentPnl = parseFloat(current.pnl?.netPnl || 0);
    const previousPnl = parseFloat(previous.netPnl || 0);
    changes.pnlChange = currentPnl - previousPnl;

    if (Math.abs(changes.pnlChange) > 10) {
      // $10'dan fazla değişim varsa bildir
      changes.hasChanges = true;
    }

    // Win rate değişimi
    changes.winRateChange = current.winRate - previous.winRate;

    // Performance durumu değişti mi?
    if (current.performance !== previous.performance) {
      changes.hasChanges = true;
      changes.performanceChange = true;
      changes.oldPerformance = previous.performance;
      changes.newPerformance = current.performance;
    }

    return changes;
  }

  /**
   * Değişiklikleri konsola yazdırır
   * @param {string} wallet - Wallet adresi
   * @param {object} changes - Değişiklikler
   */
  printChanges(wallet, changes) {
    console.log(`\n🔔 ${wallet.slice(0, 10)}... değişiklik tespit edildi:`);

    if (changes.isNew) {
      console.log('  ➕ Yeni wallet takibe alındı');
      return;
    }

    if (changes.newTrades > 0) {
      console.log(`  📝 ${changes.newTrades} yeni işlem yapıldı`);
    }

    if (Math.abs(changes.pnlChange) > 10) {
      const sign = changes.pnlChange > 0 ? '+' : '';
      const emoji = changes.pnlChange > 0 ? '📈' : '📉';
      console.log(`  ${emoji} PnL Değişimi: ${sign}$${changes.pnlChange.toFixed(2)}`);
    }

    if (changes.performanceChange) {
      console.log(`  🔄 Performans: ${changes.oldPerformance} → ${changes.newPerformance}`);
    }
  }

  /**
   * Belirlenen aralıklarla otomatik kontrol başlatır
   * @param {number} intervalMinutes - Kontrol aralığı (dakika)
   */
  startAutoTracking(intervalMinutes = 15) {
    // İlk kontrolü hemen yap
    this.checkAllWallets();

    // Cron schedule: Her X dakikada bir
    const cronExpression = `*/${intervalMinutes} * * * *`;

    cron.schedule(cronExpression, () => {
      this.checkAllWallets();
    });

    console.log(`⏰ Otomatik takip başlatıldı (${intervalMinutes} dakika aralıklarla)`);
  }

  /**
   * Manuel olarak tüm wallet'ların detaylı raporunu oluşturur
   */
  async generateReport() {
    console.log('\n📊 Detaylı Rapor Oluşturuluyor...\n');

    const analyses = await this.analyzer.compareTraders(this.trackedWallets);

    this.analyzer.printComparison(analyses);

    // Her bir trader için detaylı analiz
    for (const analysis of analyses.slice(0, 5)) {
      // İlk 5'i göster
      this.analyzer.printAnalysis(analysis);
    }

    // Raporu dosyaya kaydet
    await this.saveReport(analyses);
  }

  /**
   * Raporu JSON formatında dosyaya kaydeder
   * @param {Array} analyses - Analiz sonuçları
   */
  async saveReport(analyses) {
    try {
      const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
      const reportFile = path.join(this.dataDir, `report_${timestamp}.json`);

      await fs.writeFile(reportFile, JSON.stringify(analyses, null, 2));
      console.log(`✅ Rapor kaydedildi: ${reportFile}`);
    } catch (error) {
      console.error('Rapor kaydedilemedi:', error.message);
    }
  }
}

export default TraderTracker;
