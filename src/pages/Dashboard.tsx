import { Users, Package } from "lucide-react";
import { Sidebar } from "../components/Sidebar";
import { Navbar } from "../components/Navbar";
import { StatsCard } from "../components/StatsCard";
import { MonthlyTarget } from "../components/MonthlyTarget";
import { MonthlySalesChart } from "../components/MonthlySalesChart";
import { StatisticsChart } from "../components/StatisticsChart";
import { CustomerDemographics } from "../components/CustomerDemographics";
import { RecentOrders } from "../components/RecentOrders";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />

      <div className="lg:ml-64">
        <Navbar />

        <main className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
            <StatsCard
              title="Customers"
              value="3,782"
              trend={11.01}
              icon={<Users size={24} className="text-blue-600" />}
            />
            <StatsCard
              title="Orders"
              value="5,359"
              trend={-9.05}
              icon={<Package size={24} className="text-blue-600" />}
            />
            <MonthlyTarget />
          </div>

          <div className="mb-6">
            <MonthlySalesChart />
          </div>

          <div className="mb-6">
            <StatisticsChart />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CustomerDemographics />
            <RecentOrders />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
