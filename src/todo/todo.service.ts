import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindOptionsWhere, Like, Repository } from 'typeorm';
import { Paginated } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { StatusEnum } from './todo-status.enum.js';
import { todoNotFoundMessage } from './todo.constants.js';
import { TodoEntity } from './todo.entity.js';

export type TodoStats = Record<StatusEnum, number>;

/** Version 2 : les todos sont persistés en base via TypeORM. */
@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  addTodo(dto: CreateTodoDto): Promise<TodoEntity> {
    return this.todoRepository.save(this.todoRepository.create(dto));
  }

  /** (name OU description contient `search`) ET status = `status`, paginé. */
  async getTodos({
    search,
    status,
    page,
    limit,
  }: SearchTodoDto): Promise<Paginated<TodoEntity>> {
    const statusFilter: FindOptionsWhere<TodoEntity> = status ? { status } : {};
    const where = search
      ? [
          { ...statusFilter, name: Like(`%${search}%`) },
          { ...statusFilter, description: Like(`%${search}%`) },
        ]
      : statusFilter;

    const [data, total] = await this.todoRepository.findAndCount({
      where,
      order: { id: 'ASC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async getTodoById(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return todo;
  }

  async updateTodo(id: number, dto: UpdateTodoDto): Promise<TodoEntity> {
    const todo = await this.todoRepository.preload({ id, ...dto });
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return this.todoRepository.save(todo);
  }

  async deleteTodo(id: number): Promise<void> {
    const { affected } = await this.todoRepository.delete(id);
    if (!affected) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
  }

  async softDeleteTodo(id: number): Promise<TodoEntity> {
    const todo = await this.getTodoById(id);
    return this.todoRepository.softRemove(todo);
  }

  async restoreTodo(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOne({
      where: { id },
      withDeleted: true,
    });
    if (!todo?.deletedAt) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return this.todoRepository.recover(todo);
  }

  /** Nombre de todos par statut, calculé en une seule requête SQL (GROUP BY). */
  async countByStatus(): Promise<TodoStats> {
    const rows = await this.todoRepository
      .createQueryBuilder('todo')
      .select('todo.status', 'status')
      .addSelect('COUNT(todo.id)', 'count')
      .groupBy('todo.status')
      .getRawMany<{ status: StatusEnum; count: string }>();

    const stats = Object.fromEntries(
      Object.values(StatusEnum).map((status) => [status, 0]),
    ) as TodoStats;
    for (const { status, count } of rows) {
      stats[status] = Number(count);
    }
    return stats;
  }
}
