import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TodoMemoryController } from './todo-memory.controller.js';
import { TodoMemoryService } from './todo-memory.service.js';
import { TodoController } from './todo.controller.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService } from './todo.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([TodoEntity])],
  controllers: [TodoMemoryController, TodoController],
  providers: [TodoMemoryService, TodoService],
})
export class TodoModule {}
