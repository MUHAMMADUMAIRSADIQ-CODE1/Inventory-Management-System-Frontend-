import EmptyState from "./EmptyState";

const LowStockTable = ({ products = [] }) => {
  const getProductLabel = (product) => product.productName || product.name || "Unnamed product";

  if (!products.length) {
    return <EmptyState message="All stock levels look healthy" />;
  }

  return (
    <>
      <div className="space-y-3 p-4 sm:p-5 lg:hidden">
        {products.map((p) => (
          <div key={p._id || p.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-700">{getProductLabel(p)}</p>
                <p className="mt-1 text-xs text-slate-400">SKU: {p.sku}</p>
              </div>
              <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                Low Stock
              </span>
            </div>
            <div className="mt-3 flex items-center justify-between text-sm">
              <span className="text-slate-400">Quantity</span>
              <span className="font-medium text-slate-700">{p.quantity}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full">
        <thead className="bg-gray-50">
          <tr>
            <th className="table-th">Product</th>
            <th className="table-th">SKU</th>
            <th className="table-th">Quantity</th>
            <th className="table-th">Status</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((p) => (
            <tr key={p._id || p.id}>
              <td className="table-td font-medium text-slate-700">{getProductLabel(p)}</td>
              <td className="table-td text-slate-500">{p.sku}</td>
              <td className="table-td text-slate-700">{p.quantity}</td>
              <td className="table-td">
                <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-1 text-xs font-semibold text-red-600">
                  Low Stock
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
    </>
  );
};

export default LowStockTable;
