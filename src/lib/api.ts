import { getClientToken } from "@/lib/get-client-token";
import { apiUrl } from "@/lib/api-config";

async function request(path: string, init: RequestInit = {}): Promise<unknown> {
  const token =
    typeof window !== "undefined" ? await getClientToken() : undefined;
  const isFormData =
    typeof FormData !== "undefined" && init.body instanceof FormData;
  const response = await fetch(apiUrl(path), {
    ...init,
    credentials: "include",
    headers: {
      ...(isFormData ? {} : { "Content-Type": "application/json" }),
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...init.headers,
    },
  });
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
