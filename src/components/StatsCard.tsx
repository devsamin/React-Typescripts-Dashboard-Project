import { ArrowUp, ArrowDown } from "lucide-react";
import type { StatsCardProps } from "../types";

export const StatsCard = ({
  title,
  value,
  trend,
  icon,
  trendLabel,
}: StatsCardProps) => {
  const isPositive = trend > 0;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-4">
        {icon}
      </div>

      <p className="text-sm text-gray-600 mb-1">{title}</p>

      <div className="flex items-end justify-between">
        <h3 className="text-2xl font-bold text-gray-900">{value}</h3>

        <div
          className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? "text-emerald-600" : "text-red-600"
          }`}
        >
          {isPositive ? <ArrowUp size={16} /> : <ArrowDown size={16} />}

          <span>{Math.abs(trend)}%</span>
        </div>
      </div>

      {trendLabel && <p className="text-xs text-gray-500 mt-2">{trendLabel}</p>}
    </div>
  );
};
