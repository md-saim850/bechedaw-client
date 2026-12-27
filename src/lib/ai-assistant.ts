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

export function askBechedawAssistant(
  message: string,
  history: AssistantTurn[],
) {
  return api<AssistantReply>("/ai/chat", {
    method: "POST",
    body: JSON.stringify({ message, history }),
  });
}
