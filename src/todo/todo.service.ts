import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Brackets, Repository } from 'typeorm';
import { Paginated, paginate } from '../common/dto/pagination.dto.js';
import { CreateTodoDto } from './dto/create-todo.dto.js';
import { SearchTodoDto } from './dto/search-todo.dto.js';
import { UpdateTodoDto } from './dto/update-todo.dto.js';
import { StatusEnum } from './todo-status.enum.js';
import { todoForbiddenMessage, todoNotFoundMessage } from './todo.constants.js';
import { TodoEntity } from './todo.entity.js';

export type TodoStats = Record<StatusEnum, number>;

/** Version 2 : les todos sont persistés en base via TypeORM. */
@Injectable()
export class TodoService {
  constructor(
    @InjectRepository(TodoEntity)
    private readonly todoRepository: Repository<TodoEntity>,
  ) {}

  /** Le todo est rattaché à l'utilisateur qui l'a créé. */
  addTodo(dto: CreateTodoDto, userId: number): Promise<TodoEntity> {
    return this.todoRepository.save(
      this.todoRepository.create(Object.assign({}, dto, { userId })),
    );
  }

  /**
   * (name OU description contient `search`) ET status = `status`, paginé.
   * Les deux critères sont optionnels.
   */
  getTodos({
    search,
    status,
    ...pagination
  }: SearchTodoDto): Promise<Paginated<TodoEntity>> {
    const queryBuilder = this.todoRepository
      .createQueryBuilder('todo')
      .orderBy('todo.id', 'ASC');

    if (status) {
      queryBuilder.andWhere('todo.status = :status', { status });
    }
    if (search) {
      queryBuilder.andWhere(
        new Brackets((qb) =>
          qb
            .where('todo.name LIKE :search', { search: `%${search}%` })
            .orWhere('todo.description LIKE :search'),
        ),
      );
    }
    return paginate(queryBuilder, pagination);
  }

  async getTodoById(id: number): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOneBy({ id });
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return todo;
  }

  async updateTodo(
    id: number,
    dto: UpdateTodoDto,
    userId: number,
  ): Promise<TodoEntity> {
    // preload charge le todo existant et y applique les nouvelles valeurs.
    const todo = await this.todoRepository.preload(Object.assign({ id }, dto));
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    this.checkOwner(todo, userId);
    return this.todoRepository.save(todo);
  }

  async deleteTodo(id: number, userId: number): Promise<void> {
    const todo = await this.findOwnedTodo(id, userId, { withDeleted: true });
    await this.todoRepository.remove(todo);
  }

  async softDeleteTodo(id: number, userId: number): Promise<TodoEntity> {
    const todo = await this.findOwnedTodo(id, userId);
    return this.todoRepository.softRemove(todo);
  }

  async restoreTodo(id: number, userId: number): Promise<TodoEntity> {
    const todo = await this.findOwnedTodo(id, userId, { withDeleted: true });
    if (!todo.deletedAt) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    return this.todoRepository.recover(todo);
  }

  /** Récupère un todo et vérifie qu'il appartient bien à `userId`. */
  private async findOwnedTodo(
    id: number,
    userId: number,
    { withDeleted = false } = {},
  ): Promise<TodoEntity> {
    const todo = await this.todoRepository.findOne({
      where: { id },
      withDeleted,
    });
    if (!todo) {
      throw new NotFoundException(todoNotFoundMessage(id));
    }
    this.checkOwner(todo, userId);
    return todo;
  }

  private checkOwner(todo: TodoEntity, userId: number): void {
    if (todo.userId !== userId) {
      throw new ForbiddenException(todoForbiddenMessage(todo.id));
    }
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
