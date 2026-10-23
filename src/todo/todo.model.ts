import { StatusEnum } from './todo-status.enum.js';

/** Représentation d'un todo pour la version en mémoire (v1). */
export interface TodoModel {
  id: string;
  name: string;
  description: string;
  createdAt: Date;
  status: StatusEnum;
}
