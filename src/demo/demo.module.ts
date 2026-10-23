import { Module } from '@nestjs/common';
import { DemoService } from './demo.service.js';
import { DemoController } from './demo.controller.js';

@Module({
  providers: [DemoService],
  controllers: [DemoController],
})
export class DemoModule {}
