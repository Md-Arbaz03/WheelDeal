import { useNavigate } from "react-router-dom";
import { addProduct } from "../services/productService";
import ProductForm from "../components/ProductForm";

const AddProduct = () => {
  const navigate = useNavigate();

  const handleSubmit = async (productData, imageFile) => {
    try {
      await addProduct(productData, imageFile);
      alert("Product added successfully!");
      navigate("/");
    } catch (error) {
      console.error("Error adding product:", error);
      alert("Failed to add product.");
    }
  };

  return (
    <div className="container mt-4">
      <h2>Add New Product</h2>
      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
};

export default AddProduct;
