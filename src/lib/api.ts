import { getClientToken } from "@/lib/get-client-token";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const token =
    typeof window !== "undefined" ? await getClientToken() : undefined;
  const response = await fetch(`${API_URL}${path}`, {
    ...init,
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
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
  const payload = await response.json();
  return (payload.data ?? payload) as T;
}
