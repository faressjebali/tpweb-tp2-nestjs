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
import { Paginated } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { TodoEntity } from './todo.entity.js';
import { TodoService, TodoStats } from './todo.service.js';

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
  addTodo(@Body() dto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoService.addTodo(dto);
  }

  @Patch(':id')
  updateTodo(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateTodoDto,
  ): Promise<TodoEntity> {
    return this.todoService.updateTodo(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  deleteTodo(@Param('id', ParseIntPipe) id: number): Promise<void> {
    return this.todoService.deleteTodo(id);
  }

  @Delete(':id/soft')
  softDeleteTodo(@Param('id', ParseIntPipe) id: number): Promise<TodoEntity> {
    return this.todoService.softDeleteTodo(id);
  }

  @Patch(':id/restore')
  restoreTodo(@Param('id', ParseIntPipe) id: number): Promise<TodoEntity> {
    return this.todoService.restoreTodo(id);
  }
}
