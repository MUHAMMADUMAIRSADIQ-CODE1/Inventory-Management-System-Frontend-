import { useState, useEffect } from "react";
import { LuSave, LuX } from "react-icons/lu";

const defaultValues = {
  productName: "",
  sku: "",
  category: "",
  brand: "",
  price: "",
  quantity: "",
  supplier: "",
};

const ProductForm = ({ initialValues, onSubmit, submitting, onCancel, mode = "add" }) => {
  const [values, setValues] = useState(defaultValues);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialValues) {
      setValues({ ...defaultValues, ...initialValues });
    }
  }, [initialValues]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const validate = () => {
    const newErrors = {};

    if (!values.productName.trim()) newErrors.productName = "Product name is required";
    if (!values.sku.trim()) newErrors.sku = "SKU is required";
    if (!values.category.trim()) newErrors.category = "Category is required";
    if (!values.brand.trim()) newErrors.brand = "Brand is required";
    if (!values.supplier.trim()) newErrors.supplier = "Supplier is required";
    if (values.price === "" || values.price === null)
      newErrors.price = "Price is required";
    else if (Number(values.price) < 0) newErrors.price = "Price cannot be negative";
    if (values.quantity === "" || values.quantity === null)
      newErrors.quantity = "Quantity is required";
    else if (Number(values.quantity) < 0)
      newErrors.quantity = "Quantity cannot be negative";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit({
      ...values,
      price: Number(values.price),
      quantity: Number(values.quantity),
    });
  };

  const fields = [
    { name: "productName", label: "Product Name", type: "text", placeholder: "e.g. Wireless Mouse" },
    { name: "sku", label: "SKU", type: "text", placeholder: "e.g. WM-2024-001" },
    { name: "category", label: "Category", type: "text", placeholder: "e.g. Electronics" },
    { name: "brand", label: "Brand", type: "text", placeholder: "e.g. Logitech" },
    { name: "price", label: "Price ($)", type: "number", placeholder: "0.00" },
    { name: "quantity", label: "Quantity", type: "number", placeholder: "0" },
    { name: "supplier", label: "Supplier", type: "text", placeholder: "e.g. Tech Distributors Inc." },
  ];

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <div className="grid grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label className="label-field">{field.label}</label>
            <input
              type={field.type}
              name={field.name}
              value={values[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              min={field.type === "number" ? 0 : undefined}
              step={field.name === "price" ? "0.01" : "1"}
              className={`input-field ${errors[field.name] ? "border-red-400 focus:ring-red-400/30 focus:border-red-400" : ""}`}
            />
            {errors[field.name] && (
              <p className="mt-1 text-xs text-red-500">{errors[field.name]}</p>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 flex justify-end gap-3 border-t border-gray-100 pt-6">
        <button type="button" onClick={onCancel} className="btn-secondary">
          <LuX className="h-4 w-4" />
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="btn-primary">
          <LuSave className="h-4 w-4" />
          {submitting
            ? "Saving..."
            : mode === "edit"
              ? "Update Product"
              : "Add Product"}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;
