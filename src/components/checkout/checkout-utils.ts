export function formatCategoryLabel(categoryId: string): string {
  if (!categoryId) return "Uncategorized";
  const cleaned = categoryId.replace(/^cat-/i, "");
  return cleaned
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(" ");
}

export function formatConditionLabel(condition: string): string {
  if (!condition) return "Not specified";
  const labels: Record<string, string> = {
    new: "New",
    "like-new": "Like New",
    used: "Used",
    refurbished: "Refurbished",
  };
  const normalized = condition.trim().toLowerCase();
  if (labels[normalized]) return labels[normalized];
  return condition
    .split(/[-_ ]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function getInitials(name: string): string {
  return (
    name
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "S"
  );
}
