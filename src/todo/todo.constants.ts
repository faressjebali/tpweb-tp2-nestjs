export const TODO_CONSTRAINTS = {
  name: { min: 3, max: 10 },
  description: { min: 10 },
} as const;

export const todoNotFoundMessage = (id: number | string) =>
  `Le todo d'id ${id} n'existe pas.`;
