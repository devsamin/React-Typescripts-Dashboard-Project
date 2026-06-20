import { MoreVertical } from "lucide-react";
import type { CustomerData } from "../types";

const customerData: CustomerData[] = [
  { country: "USA", flag: "🇺", customers: 2379, percentage: 79 },
  { country: "France", flag: "🇫🇷", customers: 589, percentage: 23 },
];

export const CustomerDemographics = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Customers Demographic
          </h3>
          <p className="text-sm text-gray-600">
            Number of customer based on country
          </p>
        </div>
        <button className="p-1 hover:bg-gray-100 rounded">
          <MoreVertical size={20} className="text-gray-400" />
        </button>
      </div>

      <div className="relative h-48 mb-6 bg-gray-50 rounded-xl overflow-hidden">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
          alt="World Map"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute top-1/3 left-1/4 w-3 h-3 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute top-1/2 right-1/4 w-2 h-2 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
        <div className="absolute bottom-1/4 right-1/3 w-2 h-2 bg-blue-600 rounded-full border-2 border-white shadow-lg"></div>
      </div>

      <div className="space-y-4">
        {customerData.map((data) => (
          <div key={data.country} className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{data.flag}</span>
              <div>
                <p className="font-medium text-gray-900">{data.country}</p>
                <p className="text-sm text-gray-600">
                  {data.customers.toLocaleString()} Customers
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-24 h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-600 rounded-full"
                  style={{ width: `${data.percentage}%` }}
                ></div>
              </div>
              <span className="text-sm font-medium text-gray-900">
                {data.percentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
