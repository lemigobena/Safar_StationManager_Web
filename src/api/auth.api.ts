import { MOCK_STATION_MANAGER } from './client';

export function loginStationManager(email: string) {
  return { ...MOCK_STATION_MANAGER, email: email || MOCK_STATION_MANAGER.email };
}
