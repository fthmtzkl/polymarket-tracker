#!/usr/bin/env node

import dotenv from 'dotenv';
import TraderTracker from './tracker.js';
import TraderAnalyzer from './analyzer.js';

// .env dosyasını yükle
dotenv.config();

/**
 * Polymarket Trader Tracker
 * Başarılı trader'ları takip eder ve işlemlerini analiz eder
 */

const printBanner = () => {
  console.log('\n╔═══════════════════════════════════════════════════════════════╗');
  console.log('║                                                               ║');
  console.log('║           📊 POLYMARKET TRADER TRACKER 📊                     ║');
  console.log('║                                                               ║');
  console.log('║    Başarılı trader\'ları takip et ve stratejilerini öğren     ║');
  console.log('║                                                               ║');
  console.log('╚═══════════════════════════════════════════════════════════════╝\n');
};

const printUsage = () => {
  console.log('Kullanım:');
  console.log('  npm start                     - Otomatik takip modunu başlat');
  console.log('  npm run analyze <wallet>      - Tek bir wallet analiz et');
  console.log('  npm run track                 - Tüm tracked wallet\'ları kontrol et');
  console.log('\nÖrnekler:');
  console.log('  node src/index.js track       - Sürekli takip başlat');
  console.log('  node src/index.js analyze 0x123...  - Bir wallet analiz et');
  console.log('  node src/index.js report      - Detaylı rapor oluştur\n');
};

/**
 * Ana fonksiyon
 */
const main = async () => {
  printBanner();

  const command = process.argv[2];
  const param = process.argv[3];

  if (!command || command === 'help') {
    printUsage();
    return;
  }

  switch (command) {
    case 'track':
      await startTracking();
      break;

    case 'analyze':
      if (!param) {
        console.error('❌ Hata: Wallet adresi gerekli!');
        console.log('Kullanım: node src/index.js analyze <wallet_address>');
        return;
      }
      await analyzeSingleWallet(param);
      break;

    case 'report':
      await generateReport();
      break;

    case 'compare':
      await compareWallets();
      break;

    case 'recent':
      if (!param) {
        console.error('❌ Hata: Wallet adresi gerekli!');
        return;
      }
      await showRecentTrades(param);
      break;

    default:
      console.error(`❌ Bilinmeyen komut: ${command}`);
      printUsage();
  }
};

/**
 * Otomatik takip modunu başlatır
 */
const startTracking = async () => {
  const tracker = new TraderTracker();
  await tracker.initialize();

  const intervalMinutes = parseInt(process.env.CHECK_INTERVAL) || 15;
  tracker.startAutoTracking(intervalMinutes);

  console.log('\n💡 İpucu: Ctrl+C ile durdurun\n');

  // Program sürekli çalışsın
  process.on('SIGINT', () => {
    console.log('\n\n👋 Tracker durduruluyor...');
    process.exit(0);
  });
};

/**
 * Tek bir wallet'ı detaylı analiz eder
 * @param {string} walletAddress - Wallet adresi
 */
const analyzeSingleWallet = async (walletAddress) => {
  console.log(`🔍 ${walletAddress} analiz ediliyor...\n`);

  const analyzer = new TraderAnalyzer();
  const analysis = await analyzer.analyzeTrader(walletAddress);

  analyzer.printAnalysis(analysis);

  // Son işlemleri de göster
  console.log('📜 Son 10 İşlem:\n');
  const recentTrades = await analyzer.getRecentTrades(walletAddress, 10);

  if (recentTrades.length === 0) {
    console.log('  Henüz işlem bulunamadı.\n');
  } else {
    recentTrades.forEach((trade, index) => {
      console.log(`${index + 1}. ${trade.timestamp}`);
      console.log(`   Market: ${trade.market.slice(0, 60)}...`);
      console.log(`   ${trade.side} | Price: $${trade.price} | Size: ${trade.size} | Value: $${trade.value}`);
      console.log('');
    });
  }
};

/**
 * Tüm tracked wallet'ların raporunu oluşturur
 */
const generateReport = async () => {
  const tracker = new TraderTracker();
  await tracker.initialize();
  await tracker.generateReport();
};

/**
 * .env'deki tüm wallet'ları karşılaştırır
 */
const compareWallets = async () => {
  const walletsEnv = process.env.TRACKED_WALLETS || '';
  const wallets = walletsEnv.split(',').map(w => w.trim()).filter(w => w.length > 0);

  if (wallets.length === 0) {
    console.error('❌ .env dosyasında TRACKED_WALLETS tanımlı değil!');
    return;
  }

  const analyzer = new TraderAnalyzer();
  const ranked = await analyzer.compareTraders(wallets);

  analyzer.printComparison(ranked);
};

/**
 * Wallet'ın son işlemlerini gösterir
 * @param {string} walletAddress - Wallet adresi
 */
const showRecentTrades = async (walletAddress) => {
  const analyzer = new TraderAnalyzer();
  const trades = await analyzer.getRecentTrades(walletAddress, 20);

  console.log(`\n📜 ${walletAddress} - Son 20 İşlem:\n`);

  if (trades.length === 0) {
    console.log('  İşlem bulunamadı.\n');
    return;
  }

  console.log('# | Tarih               | Side | Price   | Size    | Value    | Market');
  console.log('──┼─────────────────────┼──────┼─────────┼─────────┼──────────┼────────────────');

  trades.forEach((trade, index) => {
    const num = (index + 1).toString().padStart(2);
    const side = trade.side.padEnd(4);
    const price = trade.price.padEnd(7);
    const size = trade.size.padEnd(7);
    const value = ('$' + trade.value).padEnd(8);
    const market = trade.market.length > 40 ? trade.market.slice(0, 37) + '...' : trade.market;

    console.log(`${num} | ${trade.timestamp} | ${side} | ${price} | ${size} | ${value} | ${market}`);
  });

  console.log('\n');
};

// Programı çalıştır
main().catch(error => {
  console.error('❌ Beklenmeyen hata:', error);
  process.exit(1);
});
