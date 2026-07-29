import Layout from "../components/layout/Layout";
import DashboardHeader from "../components/dashboard/DashboardHeader";
import StatCard from "../components/dashboard/StatCard";
import AnalyticsChart from "../components/dashboard/AnalyticsChart";
import RecentActivity from "../components/dashboard/RecentActivity";

import { dashboardStats } from "../data/dashboardData";

function Dashboard() {
  return (
    <Layout>
      <div className="space-y-8">

        {/* Header */}
        <DashboardHeader />

        {/* KPI Cards */}
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat) => (
            <StatCard
              key={stat.id}
              title={stat.title}
              value={stat.value}
              subtitle={stat.subtitle}
              icon={stat.icon}
            />
          ))}
        </div>

        {/* Analytics Section */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <AnalyticsChart />
          </div>

          <RecentActivity />
        </div>

      </div>
    </Layout>
  );
}

export default Dashboard;