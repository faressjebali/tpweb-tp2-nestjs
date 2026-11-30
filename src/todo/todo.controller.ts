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
  UseGuards,
} from '@nestjs/common';
import { User } from '../auth/decorators/user.decorator.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { Paginated } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { UserEntity } from '../user/user.entity.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService, TodoStats } from './todo.service.js';

/**
 * Partie persistance : AuthMiddleware est désactivé sur cette branche,
 * la protection passe désormais par Passport (JwtAuthGuard).
 */
@Controller({ path: 'todos', version: '2' })
@UseGuards(JwtAuthGuard)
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
    @User() { id: userId }: UserEntity,
  ): Promise<TodoEntity> {
    return this.todoService.addTodo(dto, userId);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTodoDto,
    @User() { id: userId }: UserEntity,
  ): Promise<TodoEntity> {
    return this.todoService.updateTodo(id, dto, userId);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @User() { id: userId }: UserEntity,
  ): Promise<void> {
    return this.todoService.deleteTodo(id, userId);
  }

  @Delete(':id/soft')
  softDeleteTodo(
    @Param('id', ParseIntPipe) id: number,
    @User() { id: userId }: UserEntity,
  ): Promise<TodoEntity> {
    return this.todoService.softDeleteTodo(id, userId);
  }

  @Patch(':id/restore')
  restoreTodo(
    @Param('id', ParseIntPipe) id: number,
    @User() { id: userId }: UserEntity,
  ): Promise<TodoEntity> {
    return this.todoService.restoreTodo(id, userId);
  }
}
