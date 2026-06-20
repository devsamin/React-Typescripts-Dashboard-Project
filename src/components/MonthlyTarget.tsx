import { ArrowDown, ArrowUp, MoreVertical } from "lucide-react";

export const MonthlyTarget = () => {
  const percentage = 75.55;
  const radius = 80;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Monthly Target
          </h3>
          <p className="text-sm text-gray-600">
            Target you've set for each month
          </p>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreVertical size={20} className="text-gray-400" />
        </button>
      </div>

      <div className="relative w-48 h-24 mx-auto mb-6">
        <svg className="w-full h-full" viewBox="0 0 200 110">
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M 20 100 A 80 80 0 0 1 180 100"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 text-center">
          <span className="text-3xl font-bold text-gray-900">
            {percentage}%
          </span>
          <div className="flex items-center justify-center gap-1 mt-1">
            <ArrowUp size={14} className="text-emerald-600" />
            <span className="text-sm font-medium text-emerald-600">+10%</span>
          </div>
        </div>
      </div>

      <p className="text-center text-sm text-gray-600 mb-6">
        You earn $3287 today, it's higher than last month. Keep up your good
        work!
      </p>

      <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
        <div className="text-center">
          <p className="text-xs text-gray-500 mb-1">Target</p>
          <div className="flex items-center justify-center gap-1">
            <span className="font-semibold text-gray-900">$20K</span>
            <ArrowDown size={14} className="text-red-500" />
          </div>
        </div>
        <div className="text-center border-l border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Revenue</p>
          <div className="flex items-center justify-center gap-1">
            <span className="font-semibold text-gray-900">$20K</span>
            <ArrowUp size={14} className="text-emerald-600" />
          </div>
        </div>
        <div className="text-center border-l border-gray-200">
          <p className="text-xs text-gray-500 mb-1">Today</p>
          <div className="flex items-center justify-center gap-1">
            <span className="font-semibold text-gray-900">$20K</span>
            <ArrowUp size={14} className="text-emerald-600" />
          </div>
        </div>
      </div>
    </div>
  );
};
