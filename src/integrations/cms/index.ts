import 'server-only';
import { localRepository } from './local';
import type { ContentRepository } from './types';

/**
 * Returns the active content repository.
 *
 * A Sanity adapter can be added by implementing ContentRepository in `sanity.ts` (GROQ queries
 * mapping documents onto the same types) and selecting it here when SANITY_PROJECT_ID is set.
 * See docs/CONTENT_MANAGEMENT.md.
 */
export function getContent(): ContentRepository {
  return localRepository;
}

export type { ContentRepository };
