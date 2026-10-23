import { Global, Module } from '@nestjs/common';
import * as uuid from 'uuid';
import { UUID } from './uuid.constants.js';
@Global()
@Module({
  providers: [
    {
      provide: UUID,
      useValue: uuid,
    },
  ],
  exports: [UUID],
})
export class CommonModule {}
