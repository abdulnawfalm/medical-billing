// ============================================================
// Demo authentication — for local/testing use only.
// Replace validateLogin() with a real API call in production.
// ============================================================

export interface User {
  name: string;
  role: string;
  email: string;
}

/** Demo login credentials. */
export const DEMO_CREDENTIALS = {
  email: "admin@medbill.pro",
  password: "demo1234",
} as const;

/** Returns a User on success, or null if the credentials don't match. */
export function validateLogin(email: string, password: string): User | null {
  const matches =
    email.trim().toLowerCase() === DEMO_CREDENTIALS.email &&
    password === DEMO_CREDENTIALS.password;

  if (!matches) return null;

  return {
    name: "Admin User",
    role: "Super Admin",
    email: DEMO_CREDENTIALS.email,
  };
}