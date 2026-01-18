// API Base URL - production'da otomatik olarak değişir
const API_BASE = window.location.hostname === 'localhost'
    ? 'http://localhost:3000'
    : '';

/**
 * Örnek wallet adresini input'a set eder
 */
function setExample(address) {
    document.getElementById('walletInput').value = address;
}

/**
 * Wallet analizi yapar
 */
async function analyzeWallet() {
    const walletInput = document.getElementById('walletInput');
    const walletAddress = walletInput.value.trim();

    if (!walletAddress) {
        alert('Lütfen bir wallet adresi girin');
        return;
    }

    if (!walletAddress.startsWith('0x') || walletAddress.length !== 42) {
        alert('Geçersiz wallet adresi. 0x ile başlamalı ve 42 karakter olmalı');
        return;
    }

    // Show loading
    showLoading(true);
    hideResults();

    try {
        const response = await fetch(`${API_BASE}/api/analyze`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ walletAddress })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error || 'Analiz başarısız oldu');
        }

        displayResults(result.data);
    } catch (error) {
        console.error('Analyze error:', error);
        alert('Hata: ' + error.message);
    } finally {
        showLoading(false);
    }
}

/**
 * Analiz sonuçlarını gösterir
 */
function displayResults(data) {
    const { analysis, recentTrades } = data;

    // Display stats
    displayStats(analysis);

    // Display recent trades
    displayTrades(recentTrades);

    // Show results section
    document.getElementById('resultsSection').style.display = 'block';
}

/**
 * İstatistikleri gösterir
 */
function displayStats(analysis) {
    const statsContainer = document.getElementById('traderStats');

    const netPnl = analysis.pnl ? parseFloat(analysis.pnl.netPnl || 0) : 0;
    const totalVolume = analysis.totalVolume || 0;
    const winRate = analysis.winRate || 0;
    const totalTrades = analysis.totalTrades || 0;

    const performance = analysis.performance || 'Unknown';
    const performanceClass = performance === 'Profitable' ? 'positive' :
                            performance === 'Losing' ? 'negative' : '';

    statsContainer.innerHTML = `
        <div class="stat-card">
            <div class="stat-label">Performans</div>
            <div class="stat-value">
                <span class="badge badge-${performanceClass}">${performance}</span>
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-label">Toplam İşlem</div>
            <div class="stat-value">${totalTrades}</div>
        </div>

        <div class="stat-card">
            <div class="stat-label">Kazanma Oranı</div>
            <div class="stat-value ${winRate >= 60 ? 'positive' : ''}">
                ${winRate.toFixed(1)}%
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-label">Net Kar/Zarar</div>
            <div class="stat-value ${netPnl > 0 ? 'positive' : netPnl < 0 ? 'negative' : ''}">
                $${netPnl.toFixed(2)}
            </div>
        </div>

        <div class="stat-card">
            <div class="stat-label">Toplam Hacim</div>
            <div class="stat-value">$${totalVolume.toFixed(2)}</div>
        </div>

        <div class="stat-card">
            <div class="stat-label">Ortalama Kar</div>
            <div class="stat-value ${analysis.avgProfit > 0 ? 'positive' : 'negative'}">
                $${(analysis.avgProfit || 0).toFixed(2)}
            </div>
        </div>
    `;
}

/**
 * Son işlemleri gösterir
 */
function displayTrades(trades) {
    const tradesContainer = document.getElementById('recentTrades');

    if (!trades || trades.length === 0) {
        tradesContainer.innerHTML = '<p class="text-muted">Henüz işlem bulunamadı</p>';
        return;
    }

    const tradesHTML = trades.map((trade, index) => `
        <div class="trade-item">
            <div class="trade-header">
                <div class="trade-market">${index + 1}. ${trade.market || 'Market bilgisi yok'}</div>
                <div class="trade-time">${trade.timestamp}</div>
            </div>
            <div class="trade-details">
                <div class="trade-detail">
                    <span class="trade-label">Side:</span>
                    <span class="badge badge-${trade.side === 'BUY' ? 'buy' : 'sell'}">${trade.side}</span>
                </div>
                <div class="trade-detail">
                    <span class="trade-label">Fiyat:</span>
                    <span class="trade-value">$${trade.price}</span>
                </div>
                <div class="trade-detail">
                    <span class="trade-label">Miktar:</span>
                    <span class="trade-value">${trade.size}</span>
                </div>
                <div class="trade-detail">
                    <span class="trade-label">Değer:</span>
                    <span class="trade-value">$${trade.value}</span>
                </div>
            </div>
        </div>
    `).join('');

    tradesContainer.innerHTML = tradesHTML;
}

/**
 * Leaderboard'u yükler
 */
async function loadLeaderboard() {
    const leaderboardContainer = document.getElementById('leaderboard');
    leaderboardContainer.innerHTML = '<div class="loading"><div class="spinner"></div><p>Yükleniyor...</p></div>';

    try {
        const response = await fetch(`${API_BASE}/api/leaderboard`);
        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error || 'Leaderboard yüklenemedi');
        }

        displayLeaderboard(result.data);
    } catch (error) {
        console.error('Leaderboard error:', error);
        leaderboardContainer.innerHTML = `<p class="text-muted">Hata: ${error.message}</p>`;
    }
}

/**
 * Leaderboard'u gösterir
 */
function displayLeaderboard(traders) {
    const leaderboardContainer = document.getElementById('leaderboard');

    if (!traders || traders.length === 0) {
        leaderboardContainer.innerHTML = '<p class="text-muted">Henüz takip edilen trader yok. .env dosyasına wallet adresleri ekleyin.</p>';
        return;
    }

    const leaderboardHTML = traders.map((trader, index) => {
        const rank = index + 1;
        const walletShort = `${trader.walletAddress.slice(0, 6)}...${trader.walletAddress.slice(-4)}`;
        const netPnl = trader.pnl ? parseFloat(trader.pnl.netPnl || 0) : 0;
        const winRate = trader.winRate || 0;

        return `
            <div class="leaderboard-item">
                <div class="rank rank-${rank <= 3 ? rank : ''}">${rank}</div>
                <div class="wallet-info">
                    <div class="wallet-address">${walletShort}</div>
                    <div class="wallet-stats">
                        <span>İşlemler: ${trader.totalTrades}</span>
                        <span>Win Rate: ${winRate.toFixed(1)}%</span>
                        <span class="${netPnl > 0 ? 'positive' : 'negative'}">
                            PnL: $${netPnl.toFixed(2)}
                        </span>
                        <span class="badge badge-${trader.performance === 'Profitable' ? 'profitable' : 'losing'}">
                            ${trader.performance}
                        </span>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    leaderboardContainer.innerHTML = leaderboardHTML;
}

/**
 * Wallet'ları karşılaştırır
 */
async function compareWallets() {
    const compareInput = document.getElementById('compareInput');
    const compareResults = document.getElementById('compareResults');

    const input = compareInput.value.trim();

    if (!input) {
        alert('Lütfen karşılaştırmak için wallet adresleri girin (virgülle ayırın)');
        return;
    }

    const walletAddresses = input
        .split(',')
        .map(w => w.trim())
        .filter(w => w.length > 0);

    if (walletAddresses.length < 2) {
        alert('En az 2 wallet adresi girin');
        return;
    }

    if (walletAddresses.length > 10) {
        alert('Maksimum 10 wallet karşılaştırılabilir');
        return;
    }

    compareResults.innerHTML = '<div class="loading"><div class="spinner"></div><p>Karşılaştırılıyor...</p></div>';

    try {
        const response = await fetch(`${API_BASE}/api/compare`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ walletAddresses })
        });

        const result = await response.json();

        if (!result.success) {
            throw new Error(result.error || 'Karşılaştırma başarısız oldu');
        }

        displayComparison(result.data);
    } catch (error) {
        console.error('Compare error:', error);
        compareResults.innerHTML = `<p class="text-muted">Hata: ${error.message}</p>`;
    }
}

/**
 * Karşılaştırma sonuçlarını gösterir
 */
function displayComparison(traders) {
    const compareResults = document.getElementById('compareResults');

    if (!traders || traders.length === 0) {
        compareResults.innerHTML = '<p class="text-muted">Sonuç bulunamadı</p>';
        return;
    }

    const tableHTML = `
        <table class="compare-table">
            <thead>
                <tr>
                    <th>Rank</th>
                    <th>Wallet</th>
                    <th>İşlemler</th>
                    <th>Win Rate</th>
                    <th>Net PnL</th>
                    <th>Performans</th>
                </tr>
            </thead>
            <tbody>
                ${traders.map((trader, index) => {
                    const walletShort = `${trader.walletAddress.slice(0, 8)}...${trader.walletAddress.slice(-6)}`;
                    const netPnl = trader.pnl ? parseFloat(trader.pnl.netPnl || 0) : 0;
                    const winRate = trader.winRate || 0;

                    return `
                        <tr>
                            <td>${index + 1}</td>
                            <td><code>${walletShort}</code></td>
                            <td>${trader.totalTrades}</td>
                            <td>${winRate.toFixed(1)}%</td>
                            <td class="${netPnl > 0 ? 'positive' : netPnl < 0 ? 'negative' : ''}">
                                $${netPnl.toFixed(2)}
                            </td>
                            <td>
                                <span class="badge badge-${trader.performance === 'Profitable' ? 'profitable' : 'losing'}">
                                    ${trader.performance}
                                </span>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;

    compareResults.innerHTML = tableHTML;
}

/**
 * Loading gösterir/gizler
 */
function showLoading(show) {
    document.getElementById('loading').style.display = show ? 'block' : 'none';
}

/**
 * Sonuçları gizler
 */
function hideResults() {
    document.getElementById('resultsSection').style.display = 'none';
}

/**
 * Enter tuşu ile arama
 */
document.addEventListener('DOMContentLoaded', () => {
    const walletInput = document.getElementById('walletInput');
    walletInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            analyzeWallet();
        }
    });
});
