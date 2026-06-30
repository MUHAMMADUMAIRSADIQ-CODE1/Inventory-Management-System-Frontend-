import { useState } from "react";
import { LuPencil, LuTrash2, LuArrowUpDown } from "react-icons/lu";
import { useNavigate } from "react-router-dom";
import EmptyState from "./EmptyState";
import { SkeletonRow } from "./Loader";
import Pagination from "./Pagination";
import ConfirmModal from "./ConfirmModal";

const columns = [
  { key: "productName", label: "Product Name" },
  { key: "sku", label: "SKU" },
  { key: "category", label: "Category" },
  { key: "brand", label: "Brand" },
  { key: "price", label: "Price" },
  { key: "quantity", label: "Quantity" },
  { key: "supplier", label: "Supplier" },
  { key: "createdAt", label: "Created Date" },
];

const ProductTable = ({
  products = [],
  loading,
  currentPage,
  totalPages,
  onPageChange,
  onSort,
  sortKey,
  sortDir,
  onDelete,
  deleting,
}) => {
  const navigate = useNavigate();
  const [confirmId, setConfirmId] = useState(null);

  const getStatusColor = (quantity, threshold = 10) =>
    quantity <= threshold
      ? "bg-red-50 text-red-600"
      : "bg-emerald-50 text-emerald-600";

  const handleConfirmDelete = async () => {
    await onDelete(confirmId);
    setConfirmId(null);
  };

  return (
    <div className="card overflow-hidden">
      <div className="hidden overflow-x-auto lg:block">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  onClick={() => onSort && onSort(col.key)}
                  className="table-th cursor-pointer select-none hover:text-slate-700"
                >
                  <span className="flex items-center gap-1">
                    {col.label}
                    {sortKey === col.key && (
                      <LuArrowUpDown className="h-3 w-3" />
                    )}
                  </span>
                </th>
              ))}
              <th className="table-th text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading &&
              Array.from({ length: 6 }).map((_, i) => <SkeletonRow key={i} />)}

            {!loading &&
              products.map((p) => (
                <tr key={p._id || p.id} className="hover:bg-gray-50/70">
                  <td className="table-td font-medium text-slate-800">
                    {p.productName}
                  </td>
                  <td className="table-td text-slate-500">{p.sku}</td>
                  <td className="table-td">
                    <span className="inline-flex items-center rounded-full bg-brand-50 px-2.5 py-1 text-xs font-medium text-brand-700">
                      {p.category}
                    </span>
                  </td>
                  <td className="table-td text-slate-500">{p.brand}</td>
                  <td className="table-td font-medium text-slate-700">
                    ${Number(p.price || 0).toFixed(2)}
                  </td>
                  <td className="table-td">
                    <span
                      className={`font-medium ${
                        p.quantity <= (p.lowStockThreshold || 10)
                          ? "text-red-600"
                          : "text-slate-700"
                      }`}
                    >
                      {p.quantity}
                    </span>
                  </td>
                  <td className="table-td text-slate-500">{p.supplier}</td>
                  <td className="table-td text-slate-500">
                    {p.createdAt
                      ? new Date(p.createdAt).toLocaleDateString()
                      : "-"}
                  </td>
                  <td className="table-td text-right">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => navigate(`/products/edit/${p._id || p.id}`)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-brand-50 hover:text-brand-600"
                      >
                        <LuPencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => setConfirmId(p._id || p.id)}
                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                      >
                        <LuTrash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3 p-4 lg:hidden">
        {loading &&
          Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="h-4 w-2/3 animate-pulse rounded bg-gray-100" />
              <div className="mt-3 h-3 w-1/2 animate-pulse rounded bg-gray-100" />
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="h-12 animate-pulse rounded-lg bg-gray-100" />
                <div className="h-12 animate-pulse rounded-lg bg-gray-100" />
                <div className="h-12 animate-pulse rounded-lg bg-gray-100" />
                <div className="h-12 animate-pulse rounded-lg bg-gray-100" />
              </div>
            </div>
          ))}

        {!loading &&
          products.map((p) => (
            <div key={p._id || p.id} className="rounded-xl border border-gray-100 bg-white p-4 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-800">{p.productName}</p>
                  <p className="mt-1 text-xs text-slate-500">SKU: {p.sku}</p>
                </div>
                <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusColor(p.quantity, p.lowStockThreshold || 10)}`}>
                  {p.quantity}
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-slate-500">
                <div>
                  <p className="text-slate-400">Category</p>
                  <p className="mt-0.5 truncate font-medium text-slate-700">{p.category}</p>
                </div>
                <div>
                  <p className="text-slate-400">Brand</p>
                  <p className="mt-0.5 truncate font-medium text-slate-700">{p.brand}</p>
                </div>
                <div>
                  <p className="text-slate-400">Price</p>
                  <p className="mt-0.5 font-medium text-slate-700">${Number(p.price || 0).toFixed(2)}</p>
                </div>
                <div>
                  <p className="text-slate-400">Supplier</p>
                  <p className="mt-0.5 truncate font-medium text-slate-700">{p.supplier}</p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-end gap-2 border-t border-gray-100 pt-3">
                <button
                  onClick={() => navigate(`/products/edit/${p._id || p.id}`)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-brand-50 hover:text-brand-600"
                >
                  <LuPencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => setConfirmId(p._id || p.id)}
                  className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                >
                  <LuTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
      </div>

      {!loading && products.length === 0 && (
        <EmptyState
          message="No products found"
          description="Try adjusting your search or filters, or add a new product."
        />
      )}

      {!loading && products.length > 0 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
        />
      )}

      <ConfirmModal
        open={!!confirmId}
        title="Delete this product?"
        message="This product will be permanently removed from your inventory."
        onCancel={() => setConfirmId(null)}
        onConfirm={handleConfirmDelete}
        loading={deleting}
      />
    </div>
  );
};

export default ProductTable;
