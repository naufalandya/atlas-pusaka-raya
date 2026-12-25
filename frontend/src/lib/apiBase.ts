export const API_ORIGIN: string =
  import.meta.env.VITE_API_ORIGIN !== undefined
    ? import.meta.env.VITE_API_ORIGIN
    : (import.meta.env.DEV ? 'http://localhost:8077' : '');

export const ADMIN_URL: string =
  import.meta.env.VITE_ADMIN_URL !== undefined
    ? import.meta.env.VITE_ADMIN_URL
    : (import.meta.env.DEV ? 'http://localhost:5178' : '/admin/');

export const resolveStorageUrl = (url?: string | null): string => {
  if (!url) return '';
  if (url.startsWith('/storage')) return `${API_ORIGIN}${url}`;
  return url;
};
