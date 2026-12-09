import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { WORKS_DATA } from '../../data/programs';

export async function fetchWorks() {
  if (env.useMock) {
    return mockDelay(WORKS_DATA, 140);
  }
  return apiFetch('/content/works');
}
