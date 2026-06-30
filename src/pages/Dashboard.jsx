import { useEffect, useState } from "react";
import { LuPackage, LuTriangleAlert, LuDollarSign, LuLayers } from "react-icons/lu";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import DashboardCard from "../components/DashboardCard";
import RecentProducts from "../components/RecentProducts";
import LowStockTable from "../components/LowStockTable";
import { SkeletonCard } from "../components/Loader";
import {
  getDashboardStats,
  getRecentProducts,
  getLowStockProducts,
} from "../services/api";
import { toast } from "react-toastify";

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [loading, setLoading] = useState(true);
  const formatIndianCurrency = (amount) =>
    `$${new Intl.NumberFormat("en-IN").format(Number(amount || 0))}`;

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [statsRes, recentRes, lowStockRes] = await Promise.all([
          getDashboardStats(),
          getRecentProducts(),
          getLowStockProducts(),
        ]);
        const statsPayload = statsRes.data?.data || statsRes.data || {};
        const recentPayload = recentRes.data?.data || recentRes.data || {};
        const lowStockPayload = lowStockRes.data?.data || lowStockRes.data || {};

        setStats(statsPayload);
        setRecent(Array.isArray(recentPayload) ? recentPayload : recentPayload.products || []);
        setLowStock(Array.isArray(lowStockPayload) ? lowStockPayload : lowStockPayload.products || []);
      } catch (error) {
        toast.error("Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const cards = [
    {
      title: "Total Products",
      value: stats?.totalProducts ?? 0,
      icon: LuPackage,
      color: "blue",
    },
    {
      title: "Low Stock Products",
      value: stats?.lowStockCount ?? lowStock.length,
      icon: LuTriangleAlert,
      color: "amber",
    },
    {
      title: "Total Inventory Value",
      value: Number(stats?.totalValue ?? 0),
      icon: LuDollarSign,
      color: "emerald",
      formatValue: formatIndianCurrency,
    },
    {
      title: "Total Quantity",
      value: stats?.totalQuantity ?? 0,
      icon: LuLayers,
      color: "violet",
    },
  ];

  const chartData =
    stats?.trend ||
    recent.map((p, i) => {
      const label = p.productName || p.name || `Item ${i}`;
      return {
        name: label.length > 8 ? `${label.slice(0, 8)}…` : label,
        value: p.quantity || 0,
      };
    });

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Overview of your inventory performance
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {loading
          ? Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)
          : cards.map((c) => <DashboardCard key={c.title} {...c} />)}
      </div>

      <div className="card p-5">
        <h2 className="text-sm font-semibold text-slate-700">Inventory Trend</h2>
        <div className="mt-4 h-64">
          {loading ? (
            <div className="h-full animate-pulse rounded-lg bg-gray-100" />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="value"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#colorValue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="card p-5">
          <h2 className="mb-2 text-sm font-semibold text-slate-700">Recent Products</h2>
          {loading ? (
            <div className="space-y-3 py-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100" />
              ))}
            </div>
          ) : (
            <RecentProducts products={recent} />
          )}
        </div>

        <div className="card overflow-hidden">
          <h2 className="p-5 pb-2 text-sm font-semibold text-slate-700">
            Low Stock Products
          </h2>
          {loading ? (
            <div className="space-y-3 p-5 pt-2">
              {Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="h-10 animate-pulse rounded-lg bg-gray-100" />
              ))}
            </div>
          ) : (
            <LowStockTable products={lowStock} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
