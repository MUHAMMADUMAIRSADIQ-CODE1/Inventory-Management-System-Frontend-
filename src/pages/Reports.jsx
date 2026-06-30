import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";
import { toast } from "react-toastify";
import { LuPackage, LuLayers, LuDollarSign } from "react-icons/lu";
import Loader from "../components/Loader";
import LowStockTable from "../components/LowStockTable";
import { getProducts, getLowStockProducts, getDashboardStats } from "../services/api";

const COLORS = ["#2563eb", "#0ea5e9", "#10b981", "#f59e0b", "#a855f7", "#ef4444"];

const Reports = () => {
  const [loading, setLoading] = useState(true);
  const [products, setProducts] = useState([]);
  const [lowStock, setLowStock] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    const fetchAll = async () => {
      setLoading(true);
      try {
        const [prodRes, lowRes, statsRes] = await Promise.all([
          getProducts(),
          getLowStockProducts(),
          getDashboardStats(),
        ]);
        const prodPayload = prodRes.data?.data || prodRes.data;
        const lowPayload = lowRes.data?.data || lowRes.data || {};
        setProducts(prodPayload?.products || prodPayload || []);
        setLowStock(Array.isArray(lowPayload) ? lowPayload : lowPayload.products || []);
        setStats(statsRes.data?.data || statsRes.data || {});
      } catch (error) {
        toast.error("Failed to load reports");
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  const categorySummary = Object.values(
    products.reduce((acc, p) => {
      const key = p.category || "Uncategorized";
      if (!acc[key]) acc[key] = { category: key, count: 0, value: 0 };
      acc[key].count += 1;
      acc[key].value += Number(p.price || 0) * Number(p.quantity || 0);
      return acc;
    }, {})
  );

  if (loading) {
    return <Loader fullHeight />;
  }

  return (
    <div className="space-y-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Reports</h1>
        <p className="mt-1 text-sm text-slate-500">
          Inventory summary and category breakdown
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
            <LuPackage className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Products</p>
            <p className="text-xl font-bold text-slate-800">
              {stats.totalProducts ?? products.length}
            </p>
          </div>
        </div>
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
            <LuLayers className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Categories</p>
            <p className="text-xl font-bold text-slate-800">
              {categorySummary.length}
            </p>
          </div>
        </div>
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <LuDollarSign className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs text-slate-500">Total Inventory Value</p>
            <p className="text-xl font-bold text-slate-800">
              ${Number(stats.totalValue ?? 0).toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      <div className="card p-5">
        <h2 className="mb-4 text-sm font-semibold text-slate-700">
          Category Summary
        </h2>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categorySummary}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="category" tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <YAxis tick={{ fontSize: 12, fill: "#94a3b8" }} />
              <Tooltip />
              <Bar dataKey="count" radius={[6, 6, 0, 0]}>
                {categorySummary.map((_, i) => (
                  <Cell key={i} fill={COLORS[i % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card overflow-hidden">
        <h2 className="p-5 pb-2 text-sm font-semibold text-slate-700">
          Low Stock Report
        </h2>
        <LowStockTable products={lowStock} />
      </div>
    </div>
  );
};

export default Reports;
