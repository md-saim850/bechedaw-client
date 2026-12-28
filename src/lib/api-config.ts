const DEFAULT_API_ROOT = "http://localhost:5000";

function normalizeApiBase(value: string): string {
  const trimmed = value.trim().replace(/\/+$/, "");
  const withoutDuplicateApi = trimmed.replace(/\/api$/i, "");
  return `${withoutDuplicateApi}/api`;
}

export const API_BASE_URL = normalizeApiBase(
  process.env.NEXT_PUBLIC_API_URL || DEFAULT_API_ROOT,
);

export function apiUrl(path: string): string {
  if (/^https?:\/\//i.test(path)) return path;

  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const routePath = normalizedPath.replace(/^\/api(?=\/|$)/i, "") || "/";
  return `${API_BASE_URL}${routePath}`;
}
