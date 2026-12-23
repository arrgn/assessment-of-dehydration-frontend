/** На GitHub Pages нет бэкенда, поэтому публичные данные берутся из mock. */
export const isMockOnly = () =>
  typeof window !== "undefined" &&
  window.location.hostname.endsWith(".github.io");
