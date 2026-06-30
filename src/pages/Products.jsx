import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { LuPlus, LuSearch, LuFilter } from "react-icons/lu";
import { toast } from "react-toastify";
import ProductTable from "../components/ProductTable";
import { getProducts, deleteProduct } from "../services/api";

const PAGE_SIZE = 8;

const Products = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);
  const [sortKey, setSortKey] = useState("name");
  const [sortDir, setSortDir] = useState("asc");

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await getProducts({
        search: search || undefined,
        category: category !== "all" ? category : undefined,
        page,
        limit: PAGE_SIZE,
        sortBy: sortKey,
        order: sortDir,
      });
      const payload = data?.data || data;
      setProducts(payload?.products || payload || []);
    } catch (error) {
      toast.error("Failed to load products");
      setProducts([]);
    } finally {
      setLoading(false);
    }
  }, [search, category, page, sortKey, sortDir]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  const handleDelete = async (id) => {
    setDeleting(true);
    try {
      await deleteProduct(id);
      toast.success("Product deleted successfully");
      setProducts((prev) => prev.filter((p) => (p._id || p.id) !== id));
    } catch (error) {
      toast.error("Failed to delete product");
    } finally {
      setDeleting(false);
    }
  };

  const categories = [
    "all",
    ...Array.from(new Set(products.map((p) => p.category).filter(Boolean))),
  ];

  const totalPages = Math.max(1, Math.ceil(products.length / PAGE_SIZE) || 1);
  const paginated = products.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="space-y-6">
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Products</h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage your inventory items
          </p>
        </div>
        <button onClick={() => navigate("/products/add")} className="btn-primary">
          <LuPlus className="h-4 w-4" />
          Add Product
        </button>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name or SKU..."
            className="input-field input-icon-left"
          />
        </div>
        <div className="relative sm:w-56">
          <LuFilter className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setPage(1);
            }}
            className="input-field input-icon-left"
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c === "all" ? "All Categories" : c}
              </option>
            ))}
          </select>
        </div>
      </div>

      <ProductTable
        products={paginated}
        loading={loading}
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
        onSort={handleSort}
        sortKey={sortKey}
        sortDir={sortDir}
        onDelete={handleDelete}
        deleting={deleting}
      />
    </div>
  );
};

export default Products;
