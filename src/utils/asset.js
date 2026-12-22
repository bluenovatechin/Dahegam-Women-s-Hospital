/**
 * Prepends Vite's BASE_URL so public assets work both in local dev (`/`)
 * and on GitHub Pages (`/Dahegam-Women-s-Hospital/`).
 */
export function asset(relativePath) {
  const clean = relativePath.replace(/^\/+/, '');
  return `${import.meta.env.BASE_URL}${clean}`;
}
