import { env } from '../../lib/env';
import { apiFetch, mockDelay } from '../../lib/apiClient';
import {
  SCHOOLS_DATA,
  HEALTH_FACILITIES_DATA,
  INFRASTRUCTURE_DATA,
  TEMPLES_DATA,
} from '../../data/facilities';

export async function fetchFacilities() {
  if (env.useMock) {
    return mockDelay(
      {
        schools: SCHOOLS_DATA,
        health: HEALTH_FACILITIES_DATA,
        infrastructure: INFRASTRUCTURE_DATA,
        temples: TEMPLES_DATA,
      },
      120
    );
  }
  return apiFetch('/directory/facilities');
}
