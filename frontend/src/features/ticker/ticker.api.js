import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import { TICKER_ITEMS } from '../../data/notices';

export async function fetchTickerItems() {
  if (env.useMock) {
    return mockDelay(TICKER_ITEMS, 100);
  }
  return apiFetch('/content/ticker');
}
