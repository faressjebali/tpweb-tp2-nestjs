import { Test, TestingModule } from '@nestjs/testing';
import { CommonModule } from '../common/common.module.js';
import { DemoController } from './demo.controller.js';
import { DemoService } from './demo.service.js';

describe('DemoController', () => {
  let controller: DemoController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      imports: [CommonModule],
      controllers: [DemoController],
      providers: [DemoService],
    }).compile();

    controller = module.get<DemoController>(DemoController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
