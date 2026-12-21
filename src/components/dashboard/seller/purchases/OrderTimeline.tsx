import { OrderTimeline as BaseOrderTimeline } from "../sales/OrderTimeline";
import type { PurchaseTimelineItem } from "./types";

interface OrderTimelineProps {
  timeline: PurchaseTimelineItem[];
  className?: string;
}

/**
 * Purchases share the same order lifecycle as sales, so the timeline renderer
 * is reused directly from the seller sales feature.
 */
export function OrderTimeline({ timeline, className }: OrderTimelineProps) {
  return <BaseOrderTimeline timeline={timeline} className={className} />;
}
