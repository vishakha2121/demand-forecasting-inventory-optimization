import React, { useEffect, useState } from 'react';
import { FiShoppingCart, FiDollarSign, FiPackage, FiTrendingUp } from 'react-icons/fi';
import Layout from '../components/layout/Layout';
import KPICard from '../components/dashboard/KPICard';
import ChartWrapper from '../components/dashboard/ChartWrapper';
import StockAlert from '../components/dashboard/StockAlert';
import RecentActivity from '../components/dashboard/RecentActivity';
import { dashboardService } from '../services/dashboardService';
import { useFetch } from '../hooks/useFetch';
import Spinner from '../components/common/Spinner';

const Dashboard = () => {
  const { data: kpiData, loading, error } = useFetch(() => dashboardService.getKPIs(), []);
  const [trendData, setTrendData] = useState([]);

  useEffect(() => {
    // Sample trend data
    setTrendData([
      { date: 'Week 1', sales: 12500, inventory: 8500 },
      { date: 'Week 2', sales: 14200, inventory: 8200 },
      { date: 'Week 3', sales: 13800, inventory: 7900 },
      { date: 'Week 4', sales: 15600, inventory: 7500 },
    ]);
  }, []);

  if (loading) return <Layout><div className="flex justify-center items-center h-screen"><Spinner size="lg" /></div></Layout>;

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your inventory overview</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title="Total Sales" value="₹45,200" icon={<FiShoppingCart className="w-6 h-6" />} trend={12} color="primary" />
          <KPICard title="Inventory Value" value="₹28,500" icon={<FiPackage className="w-6 h-6" />} trend={-5} color="warning" />
          <KPICard title="Turnover Ratio" value="4.8x" icon={<FiTrendingUp className="w-6 h-6" />} trend={8} color="success" />
          <KPICard title="Total Products" value="156" icon={<FiPackage className="w-6 h-6" />} trend={3} color="primary" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ChartWrapper data={trendData} type="line" title="Sales vs Inventory Trend" xKey="date" yKey="sales" />
          </div>
          <div>
            <StockAlert alerts={[]} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <RecentActivity />
          <ChartWrapper data={trendData} type="bar" title="Weekly Performance" xKey="date" yKey="inventory" />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;