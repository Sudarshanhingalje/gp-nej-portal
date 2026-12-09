import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { EVENTS_DATA } from '../../data/programs';

export async function fetchEvents() {
  if (env.useMock) {
    return mockDelay(EVENTS_DATA, 130);
  }
  return apiFetch('/events');
}
