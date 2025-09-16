import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { CommissionService } from './commission.service';

type BinanceBookTicker = {
  symbol: string;
  bidPrice: number;
  bidQty: number;
  askPrice: number;
  askQty: number;
};

export type TickerQuote = {
  bid: number;
  ask: number;
  mid: number;
  updatedAt: string;
};

@Injectable()
export class PriceService implements OnModuleInit {
  private readonly logger = new Logger(PriceService.name);
  private readonly ticker = 'BTCUSDT';
  private latestQuote: TickerQuote;

  constructor(private readonly commissionService: CommissionService) {}

  onModuleInit(): void {
    void this.updateQuote();
  }

  getQuote(): TickerQuote {
    return this.latestQuote;
  }

  async updateQuote(): Promise<void> {
    try {
      const data: BinanceBookTicker = await this.fetchBinanceTicker(
        this.ticker,
      );
      const adjusted = this.commissionService.applyCommission(
        data.bidPrice,
        data.askPrice,
      );
      this.latestQuote = {
        bid: adjusted.bid,
        ask: adjusted.ask,
        mid: adjusted.mid,
        updatedAt: new Date().toISOString(),
      };
      this.logger.log(
        `Original quote bid=${data.bidPrice} ask=${data.askPrice}`,
      );
      this.logger.log(
        `Updated quote bid=${this.latestQuote.bid} ask=${this.latestQuote.ask} mid=${this.latestQuote.mid}`,
      );
    } catch (err) {
      this.logger.error('Failed to update quote', err);
    }
  }

  private async fetchBinanceTicker(symbol: string): Promise<BinanceBookTicker> {
    const url = `https://api.binance.com/api/v3/ticker/bookTicker?symbol=${encodeURIComponent(symbol)}`;
    const res = await fetch(url, { method: 'GET' });
    if (!res.ok) {
      throw new Error(`Binance request failed: ${res.status}`);
    }
    return (await res.json()) as BinanceBookTicker;
  }
}
