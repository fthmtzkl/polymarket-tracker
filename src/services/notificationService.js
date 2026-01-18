import axios from 'axios';

/**
 * Bildirim servisi
 * Telegram, Discord veya diğer platformlara bildirim gönderir
 */
class NotificationService {
  constructor() {
    this.telegramBotToken = process.env.TELEGRAM_BOT_TOKEN;
    this.telegramChatId = process.env.TELEGRAM_CHAT_ID;
    this.discordWebhook = process.env.DISCORD_WEBHOOK_URL;
  }

  /**
   * Önemli değişiklikler için uyarı gönderir
   * @param {string} wallet - Wallet adresi
   * @param {object} changes - Değişiklik bilgileri
   */
  async sendAlert(wallet, changes) {
    const message = this.formatAlertMessage(wallet, changes);

    // Telegram bildirimi
    if (this.telegramBotToken && this.telegramChatId) {
      await this.sendTelegram(message);
    }

    // Discord bildirimi
    if (this.discordWebhook) {
      await this.sendDiscord(message);
    }
  }

  /**
   * Alert mesajını formatlar
   * @param {string} wallet - Wallet adresi
   * @param {object} changes - Değişiklikler
   */
  formatAlertMessage(wallet, changes) {
    const shortWallet = `${wallet.slice(0, 6)}...${wallet.slice(-4)}`;
    let message = `🔔 *Polymarket Alert*\n\n`;
    message += `Wallet: \`${shortWallet}\`\n`;

    if (changes.isNew) {
      message += `\n➕ Yeni trader takibe alındı`;
      return message;
    }

    if (changes.newTrades > 0) {
      message += `\n📝 Yeni İşlem: ${changes.newTrades} trade`;
    }

    if (Math.abs(changes.pnlChange) > 10) {
      const emoji = changes.pnlChange > 0 ? '📈' : '📉';
      const sign = changes.pnlChange > 0 ? '+' : '';
      message += `\n${emoji} PnL: ${sign}$${changes.pnlChange.toFixed(2)}`;
    }

    if (changes.performanceChange) {
      message += `\n🔄 ${changes.oldPerformance} → ${changes.newPerformance}`;
    }

    message += `\n\n🔗 [View on Polymarket](https://polymarket.com/profile/${wallet})`;

    return message;
  }

  /**
   * Telegram'a mesaj gönderir
   * @param {string} message - Gönderilecek mesaj
   */
  async sendTelegram(message) {
    try {
      const url = `https://api.telegram.org/bot${this.telegramBotToken}/sendMessage`;

      await axios.post(url, {
        chat_id: this.telegramChatId,
        text: message,
        parse_mode: 'Markdown',
        disable_web_page_preview: true
      });

      console.log('✅ Telegram bildirimi gönderildi');
    } catch (error) {
      console.error('❌ Telegram bildirimi gönderilemedi:', error.message);
    }
  }

  /**
   * Discord'a webhook ile mesaj gönderir
   * @param {string} message - Gönderilecek mesaj
   */
  async sendDiscord(message) {
    try {
      await axios.post(this.discordWebhook, {
        content: message.replace(/\*/g, '**'), // Markdown formatını Discord'a uyarla
        username: 'Polymarket Tracker'
      });

      console.log('✅ Discord bildirimi gönderildi');
    } catch (error) {
      console.error('❌ Discord bildirimi gönderilemedi:', error.message);
    }
  }

  /**
   * Günlük özet raporu gönderir
   * @param {Array} topTraders - En iyi performans gösteren trader'lar
   */
  async sendDailySummary(topTraders) {
    let message = `📊 *Günlük Polymarket Özeti*\n\n`;
    message += `🏆 Top Performans Gösteren Trader'lar:\n\n`;

    topTraders.slice(0, 5).forEach((trader, index) => {
      const shortWallet = `${trader.walletAddress.slice(0, 6)}...${trader.walletAddress.slice(-4)}`;
      const netPnl = trader.pnl ? parseFloat(trader.pnl.netPnl || 0) : 0;

      message += `${index + 1}. \`${shortWallet}\`\n`;
      message += `   💰 Net PnL: $${netPnl.toFixed(2)}\n`;
      message += `   ✅ Win Rate: ${trader.winRate.toFixed(1)}%\n`;
      message += `   📝 Trades: ${trader.totalTrades}\n\n`;
    });

    if (this.telegramBotToken && this.telegramChatId) {
      await this.sendTelegram(message);
    }

    if (this.discordWebhook) {
      await this.sendDiscord(message);
    }
  }
}

export default NotificationService;
