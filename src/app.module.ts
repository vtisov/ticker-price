import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ScheduleModule } from '@nestjs/schedule';
import { PriceService } from './price.service';
import { PriceController } from './price.controller';
import { IntervalService } from './interval.service';
import { CommissionService } from './commission.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true }), ScheduleModule.forRoot()],
  controllers: [PriceController],
  providers: [PriceService, IntervalService, CommissionService],
})
export class AppModule {}
