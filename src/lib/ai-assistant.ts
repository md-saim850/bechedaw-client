import { api } from "@/lib/api";

export interface AssistantProduct {
  listingId: string;
  title: string;
  price: number;
  condition: string;
  location: string;
  image: string | null;
  detailsUrl: string;
}

export interface AssistantTurn {
  role: "user" | "assistant";
  content: string;
}

export interface AssistantReply {
  message: string;
  products: AssistantProduct[];
}

interface AssistantApiPayload {
  message?: string;
  reply?: string;
  products?: AssistantProduct[];
}

export async function askBechedawAssistant(
  message: string,
  history: AssistantTurn[],
): Promise<AssistantReply> {
  const payload = await api<AssistantApiPayload>("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ message, history }),
  });

  const reply =
    typeof payload?.message === "string" && payload.message.trim()
      ? payload.message
      : typeof payload?.reply === "string" && payload.reply.trim()
        ? payload.reply
        : "";

  if (!reply) {
    throw new Error("The assistant returned an empty response. Please try again.");
  }

  return {
    message: reply,
    products: Array.isArray(payload?.products) ? payload.products : [],
  };
}
