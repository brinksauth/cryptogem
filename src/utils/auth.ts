export const sessionStorageKey = 'user_session';

export type UserSession = {
  email: string;
  isLoggedIn: true;
};

function getSessionStorage() {
  if (typeof window === 'undefined') {
    return null;
  }

  return window.sessionStorage;
}

export function readUserSession(): UserSession | null {
  const storage = getSessionStorage();
  if (!storage) {
    return null;
  }

  const raw = storage.getItem(sessionStorageKey);
  if (!raw) {
    return null;
  }

  try {
    const parsed = JSON.parse(raw) as Partial<UserSession>;
    if (typeof parsed.email === 'string' && parsed.isLoggedIn === true) {
      return { email: parsed.email, isLoggedIn: true };
    }
  } catch {
    storage.removeItem(sessionStorageKey);
  }

  return null;
}

export function writeUserSession(email: string) {
  const storage = getSessionStorage();
  if (!storage) {
    return;
  }

  storage.setItem(sessionStorageKey, JSON.stringify({ email, isLoggedIn: true }));
}

export function clearUserSession() {
  const storage = getSessionStorage();
  if (!storage) {
    return;
  }

  storage.removeItem(sessionStorageKey);
}
