import '@testing-library/jest-dom/vitest';

// `server-only` throws outside a React Server environment; it is a no-op for unit tests.
import { vi } from 'vitest';
vi.mock('server-only', () => ({}));
