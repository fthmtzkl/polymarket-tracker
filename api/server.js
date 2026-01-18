import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import TraderAnalyzer from '../src/analyzer.js';
import PolymarketClient from '../src/api/polymarketClient.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

// Initialize services
const analyzer = new TraderAnalyzer();
const client = new PolymarketClient();

// API Routes

/**
 * GET / - Ana sayfa
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html'));
});

/**
 * GET /api/health - Health check
 */
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

/**
 * POST /api/analyze - Tek bir wallet'ı analiz et
 */
app.post('/api/analyze', async (req, res) => {
  try {
    const { walletAddress } = req.body;

    if (!walletAddress) {
      return res.status(400).json({ error: 'Wallet adresi gerekli' });
    }

    // Wallet address validation (basit kontrol)
    if (!walletAddress.startsWith('0x') || walletAddress.length !== 42) {
      return res.status(400).json({ error: 'Geçersiz wallet adresi' });
    }

    console.log(`Analyzing wallet: ${walletAddress}`);

    const analysis = await analyzer.analyzeTrader(walletAddress);
    const recentTrades = await analyzer.getRecentTrades(walletAddress, 10);

    res.json({
      success: true,
      data: {
        analysis,
        recentTrades
      }
    });
  } catch (error) {
    console.error('Analyze error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Analiz sırasında hata oluştu'
    });
  }
});

/**
 * POST /api/compare - Birden fazla wallet'ı karşılaştır
 */
app.post('/api/compare', async (req, res) => {
  try {
    const { walletAddresses } = req.body;

    if (!walletAddresses || !Array.isArray(walletAddresses)) {
      return res.status(400).json({ error: 'Wallet adresleri array olarak gönderilmeli' });
    }

    if (walletAddresses.length === 0) {
      return res.status(400).json({ error: 'En az bir wallet adresi gerekli' });
    }

    if (walletAddresses.length > 10) {
      return res.status(400).json({ error: 'Maksimum 10 wallet karşılaştırılabilir' });
    }

    console.log(`Comparing ${walletAddresses.length} wallets`);

    const ranked = await analyzer.compareTraders(walletAddresses);

    res.json({
      success: true,
      data: ranked
    });
  } catch (error) {
    console.error('Compare error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Karşılaştırma sırasında hata oluştu'
    });
  }
});

/**
 * GET /api/markets - Aktif marketleri getir
 */
app.get('/api/markets', async (req, res) => {
  try {
    const markets = await client.getActiveMarkets();

    res.json({
      success: true,
      data: markets
    });
  } catch (error) {
    console.error('Markets error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Marketler alınamadı'
    });
  }
});

/**
 * GET /api/market/:id - Belirli bir market bilgisi
 */
app.get('/api/market/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const marketInfo = await client.getMarketInfo(id);

    if (!marketInfo) {
      return res.status(404).json({ error: 'Market bulunamadı' });
    }

    res.json({
      success: true,
      data: marketInfo
    });
  } catch (error) {
    console.error('Market info error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Market bilgisi alınamadı'
    });
  }
});

/**
 * GET /api/trades/:wallet - Wallet'ın son işlemlerini getir
 */
app.get('/api/trades/:wallet', async (req, res) => {
  try {
    const { wallet } = req.params;
    const limit = parseInt(req.query.limit) || 20;

    if (!wallet.startsWith('0x') || wallet.length !== 42) {
      return res.status(400).json({ error: 'Geçersiz wallet adresi' });
    }

    const trades = await analyzer.getRecentTrades(wallet, limit);

    res.json({
      success: true,
      data: trades
    });
  } catch (error) {
    console.error('Trades error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'İşlemler alınamadı'
    });
  }
});

/**
 * GET /api/leaderboard - En başarılı trader'ları getir
 */
app.get('/api/leaderboard', async (req, res) => {
  try {
    // .env'den wallet'ları al
    const walletsEnv = process.env.TRACKED_WALLETS || '';
    const wallets = walletsEnv.split(',').map(w => w.trim()).filter(w => w.length > 0);

    if (wallets.length === 0) {
      return res.json({
        success: true,
        data: [],
        message: 'Henüz takip edilen wallet yok'
      });
    }

    const ranked = await analyzer.compareTraders(wallets);

    res.json({
      success: true,
      data: ranked
    });
  } catch (error) {
    console.error('Leaderboard error:', error);
    res.status(500).json({
      success: false,
      error: error.message || 'Leaderboard alınamadı'
    });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    error: 'Internal server error'
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Endpoint bulunamadı'
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n🚀 Polymarket Tracker API çalışıyor!`);
  console.log(`📡 Server: http://localhost:${PORT}`);
  console.log(`🔗 API Docs: http://localhost:${PORT}/api/health`);
  console.log(`\n💡 Kullanılabilir Endpoints:`);
  console.log(`   POST /api/analyze - Wallet analizi`);
  console.log(`   POST /api/compare - Wallet karşılaştırma`);
  console.log(`   GET  /api/markets - Aktif marketler`);
  console.log(`   GET  /api/leaderboard - Top trader'lar`);
  console.log(`   GET  /api/trades/:wallet - İşlem geçmişi\n`);
});

export default app;
