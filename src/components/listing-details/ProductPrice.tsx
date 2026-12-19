
import { Badge } from "@/components/ui/badge";

interface ProductPriceProps {
  price: number;
  condition: string;
  status: string;
}

export default function ProductPrice({
  price,
  condition,
  status,
}: ProductPriceProps) {
  const conditionLabels: Record<string, string> = {
    new: "New",
    "like-new": "Like New",
    used: "Used",
    refurbished: "Refurbished",
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-2">
        <Badge variant="secondary">
          {conditionLabels[condition] ?? condition}
        </Badge>

        {status === "sold" && (
          <Badge variant="destructive">Sold</Badge>
        )}
      </div>

      <h2 className="text-3xl font-bold text-green-700">
        ৳{price.toLocaleString("en-BD")}
      </h2>
    </div>
  );
}
