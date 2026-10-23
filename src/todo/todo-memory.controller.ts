import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { TodoMemoryService } from './todo-memory.service.js';
import type { TodoModel } from './todo.model.js';

@Controller({ path: 'todos', version: '1' })
export class TodoMemoryController {
  constructor(private readonly todoMemoryService: TodoMemoryService) {}

  @Get()
  getTodos(): TodoModel[] {
    return this.todoMemoryService.getTodos();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseUUIDPipe) id: string): TodoModel {
    return this.todoMemoryService.getTodoById(id);
  }

  @Post()
  addTodo(@Body() dto: CreateTodoDto): TodoModel {
    return this.todoMemoryService.addTodo(dto);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateTodoDto,
  ): TodoModel {
    return this.todoMemoryService.updateTodo(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTodo(@Param('id', ParseUUIDPipe) id: string): void {
    this.todoMemoryService.deleteTodo(id);
  }
}
