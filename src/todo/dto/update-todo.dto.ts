import { PartialType } from '@nestjs/mapped-types';
import { CreateTodoDto } from './create-todo.dto.js';

/**
 * PartialType rend tous les champs de CreateTodoDto optionnels
 * tout en conservant leurs contraintes (taille, status valide).
 */
export class UpdateTodoDto extends PartialType(CreateTodoDto) {}
