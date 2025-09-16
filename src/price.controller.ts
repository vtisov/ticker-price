import { Controller, Get } from '@nestjs/common';
import { PriceService } from './price.service';
import type { TickerQuote } from './price.service';

@Controller()
export class PriceController {
  constructor(private readonly priceService: PriceService) {}

  @Get()
  getPrice(): TickerQuote {
    return this.priceService.getQuote();
  }
}
