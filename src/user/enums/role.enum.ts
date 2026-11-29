/**
 * Rôles de l'application.
 * Pour ajouter un rôle, il suffit d'ajouter une valeur ici : la colonne `role`
 * est un varchar (pas d'enum MySQL à migrer) et RolesGuard lit les rôles
 * attendus depuis le décorateur @Roles(), sans aucun rôle codé en dur.
 */
export enum Role {
  ADMIN = 'admin',
  USER = 'user',
}
