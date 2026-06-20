import { Filter } from "lucide-react";
import type { Order } from "../types";

const orders: Order[] = [
  {
    id: "1",
    product: 'MacBook Pro 13"',
    variants: 2,
    category: "Laptop",
    price: "$2399.00",
    status: "Delivered",
    image: "https://via.placeholder.com/40",
  },
  {
    id: "2",
    product: "Apple Watch Ultra",
    variants: 1,
    category: "Watch",
    price: "$879.00",
    status: "Pending",
    image: "https://via.placeholder.com/40",
  },
  {
    id: "3",
    product: "iPhone 15 Pro Max",
    variants: 2,
    category: "SmartPhone",
    price: "$1869.00",
    status: "Delivered",
    image: "https://via.placeholder.com/40",
  },
  {
    id: "4",
    product: "iPad Pro 3rd Gen",
    variants: 2,
    category: "Electronics",
    price: "$1699.00",
    status: "Canceled",
    image: "https://via.placeholder.com/40",
  },
  {
    id: "5",
    product: "AirPods Pro 2nd Gen",
    variants: 1,
    category: "Accessories",
    price: "$240.00",
    status: "Delivered",
    image: "https://via.placeholder.com/40",
  },
];

const statusColors = {
  Delivered: "bg-emerald-100 text-emerald-700",
  Pending: "bg-orange-100 text-orange-700",
  Canceled: "bg-red-100 text-red-700",
};

export const RecentOrders = () => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
            <Filter size={16} />
            Filter
          </button>
          <button className="px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 hover:bg-gray-50">
            See all
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">
                Products
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">
                Category
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">
                Price
              </th>
              <th className="text-left py-3 px-2 text-sm font-medium text-gray-600">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {orders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="py-4 px-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
                      <span className="text-xs">📦</span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900 text-sm">
                        {order.product}
                      </p>
                      <p className="text-xs text-gray-500">
                        {order.variants} Variants
                      </p>
                    </div>
                  </div>
                </td>
                <td className="py-4 px-2 text-sm text-gray-600">
                  {order.category}
                </td>
                <td className="py-4 px-2 text-sm font-medium text-gray-900">
                  {order.price}
                </td>
                <td className="py-4 px-2">
                  <span
                    className={`inline-flex px-2.5 py-1 text-xs font-medium rounded-full ${statusColors[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
