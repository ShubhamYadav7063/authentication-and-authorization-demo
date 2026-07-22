export type Role = 'Admin' | 'Manager' | 'Employee'
export type User = { id: number; name: string; email: string; role: Role }

// Hierarchical access: Admin > Manager > Employee.
// Each role can access its own dashboard and every dashboard below it.
export const roleAccess: Record<Role, Role[]> = {
  Employee: ['Employee'],
  Manager: ['Employee', 'Manager'],
  Admin: ['Employee', 'Manager', 'Admin'],
}

// Which roles are allowed to reach a given dashboard level.
export function rolesAllowedFor(level: Role): Role[] {
  return (['Admin', 'Manager', 'Employee'] as Role[]).filter((role) => canAccess(role, level))
}

export function canAccess(role: Role | undefined | null, level: Role): boolean {
  if (!role) return false
  const allowed = roleAccess[role]
  return allowed ? allowed.includes(level) : false
}

export function homeForRole(role: Role): string {
  return role === 'Admin' ? '/admin' : role === 'Manager' ? '/manager' : '/employee'
}
