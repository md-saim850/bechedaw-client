import { api, apiWithMeta } from "@/lib/api";
import { getClientToken } from "@/lib/get-client-token";
import type {
  AdminSellerApplication,
  SellerApplicationStatus,
  SellerApplicationsMeta,
} from "@/components/dashboard/admin/seller-applications/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

export async function getAdminSellerApplications(query: {
  q?: string;
  status?: SellerApplicationStatus | "all";
  page?: number;
  limit?: number;
}) {
  const params = new URLSearchParams();
  if (query.q?.trim()) params.set("q", query.q.trim());
  if (query.status && query.status !== "all") params.set("status", query.status);
  params.set("page", String(query.page ?? 1));
  params.set("limit", String(query.limit ?? 10));
  return apiWithMeta<AdminSellerApplication[], SellerApplicationsMeta>(
    `/seller-applications?${params.toString()}`,
  );
}

export function getAdminSellerApplication(id: string) {
  return api<unknown>(`/seller-applications/${encodeURIComponent(id)}`).then((value) => {
    if (!isAdminSellerApplication(value)) {
      throw new Error("Application details were incomplete. Please try again.");
    }
    return value;
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isOptionalString(value: unknown): boolean {
  return value === undefined || typeof value === "string";
}

function isAdminSellerApplication(
  value: unknown,
): value is AdminSellerApplication {
  if (!isRecord(value)) return false;
  const validStatus = ["pending", "approved", "rejected"].includes(
    String(value.status),
  );
  const applicant = value.applicant;
  const validApplicant =
    applicant === undefined ||
    applicant === null ||
    (isRecord(applicant) &&
      isOptionalString(applicant.name) &&
      isOptionalString(applicant.email) &&
      isOptionalString(applicant.phone));

  return (
    typeof value._id === "string" &&
    typeof value.userId === "string" &&
    typeof value.businessName === "string" &&
    typeof value.description === "string" &&
    typeof value.address === "string" &&
    typeof value.phone === "string" &&
    typeof value.documentUrl === "string" &&
    typeof value.createdAt === "string" &&
    validStatus &&
    validApplicant
  );
}

export function reviewSellerApplication(
  id: string,
  status: "approved" | "rejected",
  rejectionReason?: string,
) {
  return api<AdminSellerApplication>(
    `/seller-applications/${encodeURIComponent(id)}/${status === "approved" ? "approve" : "reject"}`,
    {
      method: "PATCH",
      ...(status === "rejected"
        ? { body: JSON.stringify({ rejectionReason }) }
        : {}),
    },
  );
}

export async function getSellerApplicationDocument(documentUrl: string) {
  const token = typeof window !== "undefined" ? await getClientToken() : undefined;
  const response = await fetch(`${API_URL}${documentUrl}`, {
    credentials: "include",
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.message || "Unable to load verification document");
  }
  return response.blob();
}
