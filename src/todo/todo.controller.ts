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
  Query,
} from '@nestjs/common';
import { UserId } from '../common/decorators/user-id.decorator.js';
import { Paginated } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService, TodoStats } from './todo.service.js';

/** Partie persistance : protégée par AuthMiddleware (header auth-user). */
@Controller({ path: 'todos', version: '2' })
export class TodoController {
  constructor(private readonly todoService: TodoService) {}

  @Get()
  getTodos(@Query() query: SearchTodoDto): Promise<Paginated<TodoEntity>> {
    return this.todoService.getTodos(query);
  }

  // Déclarée avant ':id' pour ne pas être capturée par cette route.
  @Get('stats')
  getStats(): Promise<TodoStats> {
    return this.todoService.countByStatus();
  }

  @Get(':id')
  getTodoById(@Param('id', ParseIntPipe) id: number): Promise<TodoEntity> {
    return this.todoService.getTodoById(id);
  }

  @Post()
  addTodo(
    @Body() dto: CreateTodoDto,
    @UserId() userId: number,
  ): Promise<TodoEntity> {
    return this.todoService.addTodo(dto, userId);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTodoDto,
    @UserId() userId: number,
  ): Promise<TodoEntity> {
    return this.todoService.updateTodo(id, dto, userId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @UserId() userId: number,
  ): Promise<void> {
    return this.todoService.deleteTodo(id, userId);
  }

  @Delete(':id/soft')
  softDeleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @UserId() userId: number,
  ): Promise<TodoEntity> {
    return this.todoService.softDeleteTodo(id, userId);
  }

  @Patch(':id/restore')
  restoreTodo(
    @Param('id', ParseIntPipe) id: number,
    @UserId() userId: number,
  ): Promise<TodoEntity> {
    return this.todoService.restoreTodo(id, userId);
  }
}
