export const MINIO_URL = "/media/dehydration/";
export const DEFAULT_IMAGE = `${import.meta.env.BASE_URL}DefaultImage.svg`;

/** Перенаправляет абсолютные адреса объектов MinIO из API через прокси Vite. */
export function mediaProxyUrl(src: string): string {
  if (!/^https?:\/\//i.test(src)) return src;

  const url = new URL(src);
  return `/media${url.pathname}${url.search}`;
}
