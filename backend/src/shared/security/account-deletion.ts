/**
 * ADMIN é um papel operacional temporário: a autoexclusão deixaria a
 * governança sem responsável. A remoção deve seguir o fluxo de /admin/users.
 */
export function canDeleteOwnAccount(role: string): boolean {
  return role !== "ADMIN";
}
