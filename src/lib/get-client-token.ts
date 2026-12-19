"use client";
import { authClient } from "@/lib/auth-client";
export async function getClientToken() {
  const { data } = await authClient.token();
  return data?.token;
}
