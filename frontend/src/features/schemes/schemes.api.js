import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { SCHEMES_DATA } from '../../data/programs';

export async function fetchSchemes() {
  if (env.useMock) {
    return mockDelay(SCHEMES_DATA, 120);
  }
  return apiFetch('/content/schemes');
}
