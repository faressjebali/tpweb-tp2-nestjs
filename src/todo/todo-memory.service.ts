import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import * as uuid from 'uuid';
import { UUID } from '../common/uuid.constants.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { StatusEnum } from './todo-status.enum.js';
import { TodoModel } from './todo.model.js';
import { todoNotFoundMessage } from './todo.constants.js';

/** Version 1 : les todos sont stockés en mémoire. */
@Injectable()
export class TodoMemoryService {
  private todos: TodoModel[] = [];

  constructor(@Inject(UUID) private readonly uuidLib: typeof uuid) {}

  getTodos(): TodoModel[] {
    return this.todos;
  }

  getTodoById(id: string): TodoModel {
    const todo = this.todos.find((todo) => todo.id === id);
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return todo;
  }

  addTodo(dto: CreateTodoDto): TodoModel {
    const todo: TodoModel = {
      id: this.uuidLib.v4(),
      name: dto.name,
      description: dto.description,
      status: dto.status ?? StatusEnum.EN_ATTENTE,
      createdAt: new Date(),
    };
    this.todos.push(todo);
    return todo;
  }

  updateTodo(id: string, dto: UpdateTodoDto): TodoModel {
    return Object.assign(this.getTodoById(id), dto);
  }

  deleteTodo(id: string): void {
    this.getTodoById(id);
    this.todos = this.todos.filter((todo) => todo.id !== id);
  }
}
