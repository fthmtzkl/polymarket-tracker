import axios from 'axios';

/**
 * Polymarket API Client
 * CLOB API ve Gamma API ile iletişim kurar
 */
class PolymarketClient {
  constructor() {
    this.clobApiUrl = process.env.CLOB_API_URL || 'https://clob.polymarket.com';
    this.gammaApiUrl = process.env.GAMMA_API_URL || 'https://gamma-api.polymarket.com';

    // GraphQL Subgraph endpoints
    this.subgraphs = {
      positions: 'https://api.goldsky.com/api/public/project_cl6mb8i9h0003e201j6li0diw/subgraphs/positions-subgraph/0.0.7/gn',
      pnl: 'https://api.goldsky.com/api/public/project_cl6mb8i9h0003e201j6li0diw/subgraphs/pnl-subgraph/0.0.14/gn',
      activity: 'https://api.goldsky.com/api/public/project_cl6mb8i9h0003e201j6li0diw/subgraphs/activity-subgraph/0.0.4/gn'
    };
  }

  /**
   * Kullanıcının trade geçmişini getirir
   * @param {string} walletAddress - Trader'ın wallet adresi
   * @param {object} params - Filtreleme parametreleri
   */
  async getUserTrades(walletAddress, params = {}) {
    try {
      const response = await axios.get(`${this.clobApiUrl}/trades`, {
        params: {
          maker_address: walletAddress.toLowerCase(),
          ...params
        }
      });
      return response.data;
    } catch (error) {
      console.error(`Trade geçmişi alınamadı (${walletAddress}):`, error.message);
      return [];
    }
  }

  /**
   * Kullanıcının pozisyonlarını GraphQL ile getirir
   * @param {string} walletAddress - Trader'ın wallet adresi
   */
  async getUserPositions(walletAddress) {
    const query = `
      query GetUserPositions($user: String!) {
        positions(where: { user: $user }, first: 100, orderBy: size, orderDirection: desc) {
          id
          user
          market
          size
          avgCostBasis
          realizedPnl
          unrealizedPnl
        }
      }
    `;

    try {
      const response = await axios.post(this.subgraphs.positions, {
        query,
        variables: { user: walletAddress.toLowerCase() }
      });
      return response.data.data.positions || [];
    } catch (error) {
      console.error(`Pozisyonlar alınamadı (${walletAddress}):`, error.message);
      return [];
    }
  }

  /**
   * Kullanıcının PnL (Profit and Loss) verilerini getirir
   * @param {string} walletAddress - Trader'ın wallet adresi
   */
  async getUserPnL(walletAddress) {
    const query = `
      query GetUserPnL($user: String!) {
        userPnLs(where: { user: $user }) {
          id
          user
          totalRealizedPnl
          totalUnrealizedPnl
          netPnl
          volume
          trades
        }
      }
    `;

    try {
      const response = await axios.post(this.subgraphs.pnl, {
        query,
        variables: { user: walletAddress.toLowerCase() }
      });

      const pnlData = response.data.data.userPnLs;
      return pnlData.length > 0 ? pnlData[0] : null;
    } catch (error) {
      console.error(`PnL verisi alınamadı (${walletAddress}):`, error.message);
      return null;
    }
  }

  /**
   * Market bilgilerini getirir
   * @param {string} marketId - Market ID
   */
  async getMarketInfo(marketId) {
    try {
      const response = await axios.get(`${this.gammaApiUrl}/markets/${marketId}`);
      return response.data;
    } catch (error) {
      console.error(`Market bilgisi alınamadı (${marketId}):`, error.message);
      return null;
    }
  }

  /**
   * Aktif marketleri getirir
   */
  async getActiveMarkets() {
    try {
      const response = await axios.get(`${this.gammaApiUrl}/markets`, {
        params: {
          closed: false,
          limit: 100
        }
      });
      return response.data;
    } catch (error) {
      console.error('Aktif marketler alınamadı:', error.message);
      return [];
    }
  }

  /**
   * Kullanıcının aktivite geçmişini getirir
   * @param {string} walletAddress - Trader'ın wallet adresi
   */
  async getUserActivity(walletAddress) {
    const query = `
      query GetUserActivity($user: String!) {
        activities(where: { user: $user }, first: 100, orderBy: timestamp, orderDirection: desc) {
          id
          user
          type
          market
          amount
          price
          timestamp
          txHash
        }
      }
    `;

    try {
      const response = await axios.post(this.subgraphs.activity, {
        query,
        variables: { user: walletAddress.toLowerCase() }
      });
      return response.data.data.activities || [];
    } catch (error) {
      console.error(`Aktivite geçmişi alınamadı (${walletAddress}):`, error.message);
      return [];
    }
  }
}

export default PolymarketClient;
