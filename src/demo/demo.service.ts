import { Injectable, Inject } from '@nestjs/common';
import { UUID } from '../common/uuid.constants.js';
import * as uuid from 'uuid';
@Injectable()
export class DemoService {
  constructor(@Inject(UUID) private readonly uuidLib: typeof uuid) {}
  generateUUID(): string {
    return this.uuidLib.v4();
  }
}
