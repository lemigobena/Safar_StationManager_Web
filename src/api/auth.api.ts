import type { StationManagerUser } from '../types';
import { ApiClientError, TOKEN_KEY, apiRequest } from './client';

const SESSION_KEY = 'safar_sm_session';

interface LoginApiResponse {
  token: string;
  user: {
    id: string;
    name: string;
    email: string;
    role: string;
    stationId: string;
    stationName: string;
  };
}

export function getStoredSession(): StationManagerUser | null {
  try {
    const token = window.localStorage.getItem(TOKEN_KEY) ?? window.sessionStorage.getItem(TOKEN_KEY);
    const raw = window.localStorage.getItem(SESSION_KEY) ?? window.sessionStorage.getItem(SESSION_KEY);
    if (!token || !raw) return null;
    const parsed = JSON.parse(raw) as Partial<StationManagerUser>;
    if (!parsed.email || !parsed.name || !parsed.station || !parsed.stationId) return null;
    return {
      id: parsed.id ?? '',
      name: parsed.name,
      station: parsed.station,
      stationId: parsed.stationId,
      email: parsed.email,
      role: 'STATION_MANAGER',
    };
  } catch {
    return null;
  }
}

export async function loginStationManager(
  email: string,
  password: string,
  remember = true,
): Promise<StationManagerUser> {
  const result = await apiRequest<LoginApiResponse>('/api/auth/login', {
    method: 'POST',
    auth: false,
    body: { identifier: email.trim(), password },
  });

  if (result.user.role !== 'STATION_MANAGER') {
    throw new ApiClientError(403, 'FORBIDDEN', 'Only Station Manager accounts can sign in to this portal.');
  }

  const user: StationManagerUser = {
    id: result.user.id,
    name: result.user.name,
    station: result.user.stationName,
    stationId: result.user.stationId,
    email: result.user.email,
    role: 'STATION_MANAGER',
  };

  try {
    const target = remember ? window.localStorage : window.sessionStorage;
    const other = remember ? window.sessionStorage : window.localStorage;
    other.removeItem(SESSION_KEY);
    other.removeItem(TOKEN_KEY);
    target.setItem(SESSION_KEY, JSON.stringify(user));
    target.setItem(TOKEN_KEY, result.token);
  } catch {
    // ignore storage errors
  }

  return user;
}

export function logoutStationManager(): void {
  try {
    window.localStorage.removeItem(SESSION_KEY);
    window.sessionStorage.removeItem(SESSION_KEY);
    window.localStorage.removeItem(TOKEN_KEY);
    window.sessionStorage.removeItem(TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}
