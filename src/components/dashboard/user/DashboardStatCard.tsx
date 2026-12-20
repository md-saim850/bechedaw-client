import { LucideIcon } from "lucide-react";

interface DashboardStatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
}

export function DashboardStatCard({
  title,
  value,
  description,
  icon: Icon,
}: DashboardStatCardProps) {
  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
      <div className="flex items-center justify-between">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-leaf">
          <Icon size={23} />
        </div>
      </div>

      <p className="mt-5 text-sm font-medium text-gray-500">{title}</p>

      <h2 className="mt-1 text-2xl font-bold text-gray-900">{value}</h2>

      <p className="mt-2 text-xs text-gray-400">{description}</p>
    </div>
  );
}