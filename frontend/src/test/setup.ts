import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { servidor } from './servidor';

// APIs do navegador que o jsdom não oferece e o Radix usa.
globalThis.ResizeObserver ??= class {
  observe() {}
  unobserve() {}
  disconnect() {}
};
Element.prototype.scrollIntoView ??= () => {};
window.scrollTo = () => {};

beforeAll(() => servidor.listen({ onUnhandledFrame: 'error' }));
afterEach(() => {
  cleanup();
  servidor.resetHandlers();
  localStorage.clear();
});
afterAll(() => servidor.close());
