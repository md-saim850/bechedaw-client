import { getClientToken } from "@/lib/get-client-token";
import { apiUrl } from "@/lib/api-config";

export async function apiFetch(
  path: string,
  init: RequestInit = {},
): Promise<Response> {
  const token =
    typeof window !== "undefined" ? await getClientToken() : undefined;
  const isFormData =
    typeof FormData !== "undefined" && init.body instanceof FormData;
  const headers = new Headers(init.headers);
  if (!isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  } else {
    headers.delete("Authorization");
  }

  return fetch(apiUrl(path), {
    ...init,
    credentials: "include",
    headers,
  });
}

async function request(path: string, init: RequestInit = {}): Promise<unknown> {
  const response = await apiFetch(path, init);
  if (!response.ok) {
    const body = await response
      .json()
      .catch(() => ({ message: "Request failed" }));
    throw new Error(body.message || "Request failed");
  }
  return response.json();
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const payload = await request(path, init);
  if (payload && typeof payload === "object" && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

export interface ApiEnvelope<T, M> {
  data: T;
  meta?: M;
}

export async function apiWithMeta<T, M = Record<string, unknown>>(
  path: string,
  init: RequestInit = {},
): Promise<{ data: T; meta: M | undefined }> {
  const payload = await request(path, init);
  if (payload && typeof payload === "object" && "data" in payload) {
    const envelope = payload as ApiEnvelope<T, M>;
    return { data: envelope.data, meta: envelope.meta };
  }
  return { data: payload as T, meta: undefined };
}
