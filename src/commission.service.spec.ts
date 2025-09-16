import { CommissionService } from './commission.service';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigService } from '@nestjs/config';

describe('CommissionService', () => {
  let service: CommissionService;
  let mockConfig: { get: jest.Mock };

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('applies 0.01% commission correctly with exact rounding', async () => {
    mockConfig = {
      get: jest.fn(() => 0.0001),
    };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommissionService,
        { provide: ConfigService, useValue: mockConfig },
      ],
    }).compile();
    service = module.get<CommissionService>(CommissionService);

    const { bid, ask, mid } = service.applyCommission(100, 200);
    expect(bid).toBe(99.99);
    expect(ask).toBe(200.02);
    expect(mid).toBe(150.005);
  });

  it('throws error when commission is invalid (<0 or >=1)', async () => {
    await expect(
      Test.createTestingModule({
        providers: [
          CommissionService,
          { provide: ConfigService, useValue: { get: jest.fn(() => 1.5) } },
        ],
      }).compile(),
    ).rejects.toThrow();

    await expect(
      Test.createTestingModule({
        providers: [
          CommissionService,
          { provide: ConfigService, useValue: { get: jest.fn(() => 1) } },
        ],
      }).compile(),
    ).rejects.toThrow();

    await expect(
      Test.createTestingModule({
        providers: [
          CommissionService,
          { provide: ConfigService, useValue: { get: jest.fn(() => -0.1) } },
        ],
      }).compile(),
    ).rejects.toThrow();
  });

  it('handles asymmetric numbers with rounding to 8 decimals', async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CommissionService,
        { provide: ConfigService, useValue: { get: jest.fn(() => 0.0015) } },
      ],
    }).compile();
    service = module.get<CommissionService>(CommissionService);

    const { bid, ask, mid } = service.applyCommission(27000.12, 27010.34);
    expect(bid).toBe(26959.61982);
    expect(ask).toBe(27050.85551);
    expect(mid).toBe(27005.237665);
  });
});
