import { LuPackage } from "react-icons/lu";
import EmptyState from "./EmptyState";

const RecentProducts = ({ products = [] }) => {
  const getProductLabel = (product) => product.productName || product.name || "Unnamed product";

  if (!products.length) {
    return <EmptyState message="No recent products yet" />;
  }

  return (
    <div className="divide-y divide-gray-100">
      {products.map((p) => (
        <div key={p._id || p.id} className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600">
              <LuPackage className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-700">{getProductLabel(p)}</p>
              <p className="text-xs text-slate-400">SKU: {p.sku}</p>
            </div>
          </div>
          <div className="text-left sm:text-right">
            <p className="text-sm font-semibold text-slate-700">
              ${Number(p.price || 0).toFixed(2)}
            </p>
            <p className="text-xs text-slate-400">Qty: {p.quantity}</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecentProducts;
