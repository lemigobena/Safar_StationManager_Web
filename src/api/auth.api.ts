import { MOCK_STATION_MANAGER } from './client';
import type { StationManagerUser } from '../types';

const SESSION_KEY = 'safar_sm_session';

export function getStoredSession(): StationManagerUser | null {
  try {
    const raw = window.localStorage.getItem(SESSION_KEY) ?? window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StationManagerUser>;
    if (!parsed.email || !parsed.name || !parsed.station) return null;
    return {
      id: parsed.id ?? MOCK_STATION_MANAGER.id,
      name: parsed.name,
      station: parsed.station,
      email: parsed.email,
    };
  } catch {
    return null;
  }
}

export function loginStationManager(email: string, remember = true): StationManagerUser {
  const user: StationManagerUser = {
    ...MOCK_STATION_MANAGER,
    email: email.trim() || MOCK_STATION_MANAGER.email,
  };
  try {
    const target = remember ? window.localStorage : window.sessionStorage;
    const other = remember ? window.sessionStorage : window.localStorage;
    other.removeItem(SESSION_KEY);
    target.setItem(SESSION_KEY, JSON.stringify(user));
  } catch {
    // ignore storage errors
  }
  return user;
}

export function logoutStationManager(): void {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
  } catch {
    // ignore storage errors
  }
}
