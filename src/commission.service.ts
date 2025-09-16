import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

type Adjusted = { bid: number; ask: number; mid: number };

function round8(value: number): number {
  return Math.round(value * 1e8) / 1e8;
}

@Injectable()
export class CommissionService {
  private readonly logger = new Logger(CommissionService.name);
  private readonly commissionPct: number;

  constructor(private readonly configService: ConfigService) {
    this.commissionPct = Number(
      this.configService.get<number>('COMMISSION') ?? 0.0001,
    );
    if (this.commissionPct < 0 || this.commissionPct >= 1) {
      throw new Error(
        `Invalid commission pct: ${this.commissionPct} should be [0, 1)`,
      );
    }
    this.logger.log(`Initialized commission=${this.commissionPct}`);
  }

  applyCommission(bid: number, ask: number): Adjusted {
    const adjBid = round8(bid * (1 - this.commissionPct));
    const adjAsk = round8(ask * (1 + this.commissionPct));
    const mid = round8((adjBid + adjAsk) / 2);
    return { bid: adjBid, ask: adjAsk, mid };
  }
}
