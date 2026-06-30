import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ProductForm from "../components/ProductForm";
import Loader from "../components/Loader";
import { getProduct, updateProduct } from "../services/api";

const EditProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await getProduct(id);
        setProduct(data?.product || data?.data || data);
      } catch (error) {
        toast.error("Failed to load product");
        navigate("/products");
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, navigate]);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await updateProduct(id, values);
      toast.success("Product updated successfully");
      navigate("/products");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to update product";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Edit Product</h1>
        <p className="mt-1 text-sm text-slate-500">Update product details</p>
      </div>

      <div className="mx-auto max-w-3xl">
        {loading ? (
          <div className="card">
            <Loader fullHeight />
          </div>
        ) : (
          <ProductForm
            mode="edit"
            initialValues={product}
            onSubmit={handleSubmit}
            submitting={submitting}
            onCancel={() => navigate("/products")}
          />
        )}
      </div>
    </div>
  );
};

export default EditProduct;
