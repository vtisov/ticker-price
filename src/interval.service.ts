import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { SchedulerRegistry } from '@nestjs/schedule';
import { ConfigService } from '@nestjs/config';
import { PriceService } from './price.service';

@Injectable()
export class IntervalService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(IntervalService.name);
  private readonly intervalName = 'update-ticker';

  constructor(
    private readonly schedulerRegistry: SchedulerRegistry,
    private readonly configService: ConfigService,
    private readonly priceService: PriceService,
  ) {}

  onModuleInit(): void {
    const seconds =
      this.configService.get<number>('PRICE_UPDATE_SECONDS') ?? 10;
    const timeout = seconds * 1000;
    this.schedulerRegistry.addInterval(
      this.intervalName,
      setInterval(() => {
        void this.priceService.updateQuote();
      }, timeout),
    );
    this.logger.log(
      `Interval ${this.intervalName} scheduled every ${timeout}ms`,
    );
  }

  onModuleDestroy(): void {
    this.schedulerRegistry.deleteInterval(this.intervalName);
  }
}
