import { env } from '../../lib/env';
import { ApiError, apiFetch, mockDelay } from '../../lib/apiClient';
import { NOTICES_DATA } from '../../data/notices';
import { noticesListSchema } from './notices.schema';

export async function fetchNotices({ simulateDisabled = false } = {}) {
  if (simulateDisabled) {
    throw new ApiError('Notice service disabled for testing', 503, 'SERVICE_MAINTENANCE');
  }

  if (env.useMock) {
    const data = await mockDelay(NOTICES_DATA, 160);
    return noticesListSchema.parse(data);
  }

  const data = await apiFetch('/notices');
  return noticesListSchema.parse(data);
}
