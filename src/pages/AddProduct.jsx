import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import ProductForm from "../components/ProductForm";
import { createProduct } from "../services/api";

const AddProduct = () => {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (values) => {
    setSubmitting(true);
    try {
      await createProduct(values);
      toast.success("Product added successfully");
      navigate("/products");
    } catch (error) {
      const message = error.response?.data?.message || "Failed to add product";
      console.log(error);
      
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Add Product</h1>
        <p className="mt-1 text-sm text-slate-500">
          Add a new item to your inventory
        </p>
      </div>

      <div className="mx-auto max-w-3xl">
        <ProductForm
          mode="add"
          onSubmit={handleSubmit}
          submitting={submitting}
          onCancel={() => navigate("/products")}
        />
      </div>
    </div>
  );
};

export default AddProduct;
