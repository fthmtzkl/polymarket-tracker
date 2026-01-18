import PolymarketClient from './api/polymarketClient.js';

/**
 * Trader performans analiz modülü
 */
class TraderAnalyzer {
  constructor() {
    this.client = new PolymarketClient();
  }

  /**
   * Trader'ın detaylı performans analizini yapar
   * @param {string} walletAddress - Analiz edilecek wallet adresi
   */
  async analyzeTrader(walletAddress) {
    console.log(`\n🔍 Analyzing trader: ${walletAddress}\n`);

    // Paralel olarak tüm verileri çek
    const [trades, pnlData, positions, activities] = await Promise.all([
      this.client.getUserTrades(walletAddress),
      this.client.getUserPnL(walletAddress),
      this.client.getUserPositions(walletAddress),
      this.client.getUserActivity(walletAddress)
    ]);

    const analysis = {
      walletAddress,
      totalTrades: trades.length,
      pnl: pnlData,
      positions: positions,
      recentActivity: activities.slice(0, 10),
      winRate: 0,
      avgProfit: 0,
      totalVolume: 0,
      mostTradedMarkets: [],
      performance: 'Unknown'
    };

    // Trade analizi
    if (trades.length > 0) {
      const tradeStats = this.analyzeTrades(trades);
      analysis.winRate = tradeStats.winRate;
      analysis.avgProfit = tradeStats.avgProfit;
      analysis.mostTradedMarkets = tradeStats.topMarkets;
    }

    // PnL analizi
    if (pnlData) {
      analysis.totalVolume = parseFloat(pnlData.volume || 0);
      const netPnl = parseFloat(pnlData.netPnl || 0);

      if (netPnl > 0) {
        analysis.performance = 'Profitable';
      } else if (netPnl < 0) {
        analysis.performance = 'Losing';
      } else {
        analysis.performance = 'Break Even';
      }
    }

    return analysis;
  }

  /**
   * Trade'leri analiz eder ve istatistikler çıkarır
   * @param {Array} trades - Trade dizisi
   */
  analyzeTrades(trades) {
    let wins = 0;
    let totalProfit = 0;
    const marketCounts = {};

    trades.forEach(trade => {
      // Market sayımı
      const market = trade.market || trade.asset_id;
      marketCounts[market] = (marketCounts[market] || 0) + 1;

      // Kar/Zarar hesaplama (basitleştirilmiş)
      if (trade.price && trade.size) {
        const tradeValue = parseFloat(trade.price) * parseFloat(trade.size);
        totalProfit += tradeValue;

        if (tradeValue > 0) {
          wins++;
        }
      }
    });

    // En çok işlem yapılan marketler
    const topMarkets = Object.entries(marketCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([market, count]) => ({ market, count }));

    return {
      winRate: trades.length > 0 ? (wins / trades.length) * 100 : 0,
      avgProfit: trades.length > 0 ? totalProfit / trades.length : 0,
      topMarkets
    };
  }

  /**
   * Birden fazla trader'ı karşılaştırır
   * @param {Array<string>} walletAddresses - Wallet adresleri dizisi
   */
  async compareTraders(walletAddresses) {
    console.log(`\n📊 Comparing ${walletAddresses.length} traders...\n`);

    const analyses = await Promise.all(
      walletAddresses.map(addr => this.analyzeTrader(addr))
    );

    // Performansa göre sırala
    const ranked = analyses
      .filter(a => a.totalTrades >= (process.env.MIN_TRADES || 10))
      .sort((a, b) => {
        const aPnl = a.pnl ? parseFloat(a.pnl.netPnl || 0) : 0;
        const bPnl = b.pnl ? parseFloat(b.pnl.netPnl || 0) : 0;
        return bPnl - aPnl;
      });

    return ranked;
  }

  /**
   * Trader'ın son işlemlerini detaylı gösterir
   * @param {string} walletAddress - Wallet adresi
   * @param {number} limit - Gösterilecek işlem sayısı
   */
  async getRecentTrades(walletAddress, limit = 20) {
    const trades = await this.client.getUserTrades(walletAddress, {
      limit
    });

    const detailedTrades = [];

    for (const trade of trades.slice(0, limit)) {
      const marketInfo = await this.client.getMarketInfo(trade.market || trade.asset_id);

      detailedTrades.push({
        timestamp: new Date(trade.timestamp * 1000).toLocaleString('tr-TR'),
        market: marketInfo?.question || trade.market,
        side: trade.side || 'UNKNOWN',
        price: parseFloat(trade.price).toFixed(4),
        size: parseFloat(trade.size).toFixed(2),
        value: (parseFloat(trade.price) * parseFloat(trade.size)).toFixed(2),
        txHash: trade.transaction_hash
      });
    }

    return detailedTrades;
  }

  /**
   * Analiz sonuçlarını formatlı olarak gösterir
   * @param {object} analysis - Analiz sonucu
   */
  printAnalysis(analysis) {
    console.log('═══════════════════════════════════════════════════════');
    console.log(`👤 Trader: ${analysis.walletAddress}`);
    console.log('═══════════════════════════════════════════════════════');
    console.log(`📈 Performance: ${analysis.performance}`);
    console.log(`🎯 Total Trades: ${analysis.totalTrades}`);
    console.log(`✅ Win Rate: ${analysis.winRate.toFixed(2)}%`);
    console.log(`💰 Avg Profit/Trade: $${analysis.avgProfit.toFixed(2)}`);
    console.log(`📊 Total Volume: $${analysis.totalVolume.toFixed(2)}`);

    if (analysis.pnl) {
      console.log(`\n💵 PnL Summary:`);
      console.log(`  Realized PnL: $${parseFloat(analysis.pnl.totalRealizedPnl || 0).toFixed(2)}`);
      console.log(`  Unrealized PnL: $${parseFloat(analysis.pnl.totalUnrealizedPnl || 0).toFixed(2)}`);
      console.log(`  Net PnL: $${parseFloat(analysis.pnl.netPnl || 0).toFixed(2)}`);
    }

    if (analysis.mostTradedMarkets.length > 0) {
      console.log(`\n🔥 Most Traded Markets:`);
      analysis.mostTradedMarkets.forEach((m, i) => {
        console.log(`  ${i + 1}. Market ${m.market.slice(0, 10)}... (${m.count} trades)`);
      });
    }

    if (analysis.positions.length > 0) {
      console.log(`\n📍 Active Positions: ${analysis.positions.length}`);
      analysis.positions.slice(0, 3).forEach((pos, i) => {
        console.log(`  ${i + 1}. Market: ${pos.market.slice(0, 10)}... | Size: ${parseFloat(pos.size).toFixed(2)}`);
      });
    }

    console.log('═══════════════════════════════════════════════════════\n');
  }

  /**
   * Karşılaştırma sonuçlarını tablo formatında gösterir
   * @param {Array} rankedTraders - Sıralanmış trader dizisi
   */
  printComparison(rankedTraders) {
    console.log('\n╔═══════════════════════════════════════════════════════════════════════════╗');
    console.log('║                         🏆 TRADER LEADERBOARD 🏆                          ║');
    console.log('╚═══════════════════════════════════════════════════════════════════════════╝\n');

    console.log('Rank | Wallet (short)    | Trades | Win Rate | Net PnL      | Performance');
    console.log('─────┼───────────────────┼────────┼──────────┼──────────────┼─────────────');

    rankedTraders.forEach((trader, index) => {
      const wallet = `${trader.walletAddress.slice(0, 6)}...${trader.walletAddress.slice(-4)}`;
      const netPnl = trader.pnl ? parseFloat(trader.pnl.netPnl || 0) : 0;
      const pnlStr = `$${netPnl.toFixed(2)}`.padEnd(12);
      const trades = trader.totalTrades.toString().padEnd(6);
      const winRate = `${trader.winRate.toFixed(1)}%`.padEnd(8);

      console.log(
        `${(index + 1).toString().padEnd(4)} | ${wallet.padEnd(17)} | ${trades} | ${winRate} | ${pnlStr} | ${trader.performance}`
      );
    });

    console.log('\n');
  }
}

export default TraderAnalyzer;
