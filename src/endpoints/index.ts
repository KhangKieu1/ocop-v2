import type { Endpoint } from 'payload';
import { downloadSubmissionFileEndpoint } from './downloadSubmissionFile';
import { healthEndpoint } from './health';
import { searchEndpoint } from './search';
import { submitEndpoint } from './submit';
import { suggestEndpoint } from './suggest';
import { trackEndpoint } from './track';

export {
  downloadSubmissionFileEndpoint,
  healthEndpoint,
  searchEndpoint,
  submitEndpoint,
  suggestEndpoint,
  trackEndpoint,
};

export const customEndpoints: Endpoint[] = [
  submitEndpoint,
  trackEndpoint,
  downloadSubmissionFileEndpoint,
  searchEndpoint,
  suggestEndpoint,
  healthEndpoint,
];
