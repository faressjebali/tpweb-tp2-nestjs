import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { User } from '../auth/decorators/user.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { UserEntity } from '../user/user.entity.js';
import { CvEntity } from './cv.entity.js';
import { CvService } from './cv.service.js';
import { CreateCvDto } from './dto/create-cv.dto.js';
import { UpdateCvDto } from './dto/update-cv.dto.js';

/** Toutes les routes des cvs nécessitent d'être connecté. */
@Controller('cvs')
@UseGuards(JwtAuthGuard)
export class CvController {
  constructor(private readonly cvService: CvService) {}

  @Post()
  create(
    @Body() dto: CreateCvDto,
    @User() user: UserEntity,
  ): Promise<CvEntity> {
    return this.cvService.createFor(dto, user);
  }

  @Get()
  findAll(@User() user: UserEntity): Promise<CvEntity[]> {
    return this.cvService.findAllFor(user);
  }

  @Get(':id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserEntity,
  ): Promise<CvEntity> {
    return this.cvService.findOneFor(id, user);
  }

  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateCvDto,
    @User() user: UserEntity,
  ): Promise<CvEntity> {
    return this.cvService.updateFor(id, dto, user);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(
    @Param('id', ParseIntPipe) id: number,
    @User() user: UserEntity,
  ): Promise<void> {
    return this.cvService.removeFor(id, user);
  }
}
