import { useState, useEffect } from "react";

const ProductForm = ({ onSubmit, initialData = {} }) => {
  // State for all fields in the new Product model
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [brand, setBrand] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [stockQuantity, setStockQuantity] = useState("");
  const [productAvailable, setProductAvailable] = useState(true);
  const [releaseDate, setReleaseDate] = useState("");
  const [imageFile, setImageFile] = useState(null);

  // Effect to populate form data for editing, runs only once
  useEffect(() => {
    if (initialData && initialData.id) {
      setName(initialData.name || "");
      setDescription(initialData.description || "");
      setBrand(initialData.brand || "");
      setPrice(initialData.price || "");
      setCategory(initialData.category || "");
      setStockQuantity(initialData.stockQuantity || "");
    }
  }, []); // Empty dependency array ensures this runs only on mount

  const handleSubmit = (e) => {
    e.preventDefault();
    const productData = {
      name,
      description,
      brand,
      price: parseFloat(price),
      category,
      stockQuantity: parseInt(stockQuantity, 10),
      productAvailable,
      releaseDate,
    };
    onSubmit(productData, imageFile);
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded bg-light">
      {/* Name */}
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Product Name
        </label>
        <input
          type="text"
          className="form-control"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      {/* Description */}
      <div className="mb-3">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          className="form-control"
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
      </div>

      {/* Brand */}
      <div className="mb-3">
        <label htmlFor="brand" className="form-label">
          Brand
        </label>
        <input
          type="text"
          className="form-control"
          id="brand"
          value={brand}
          onChange={(e) => setBrand(e.target.value)}
          required
        />
      </div>

      {/* Price & Category */}
      <div className="row mb-3">
        <div className="col">
          <label htmlFor="price" className="form-label">
            Price
          </label>
          <input
            type="number"
            step="0.01"
            className="form-control"
            id="price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            required
          />
        </div>
        <div className="col">
          <label htmlFor="category" className="form-label">
            Category
          </label>
          <input
            type="text"
            className="form-control"
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Stock & Release Date */}
      <div className="row mb-3">
        <div className="col">
          <label htmlFor="stockQuantity" className="form-label">
            Stock Quantity
          </label>
          <input
            type="number"
            className="form-control"
            id="stockQuantity"
            value={stockQuantity}
            onChange={(e) => setStockQuantity(e.target.value)}
            required
          />
        </div>
        <div className="col">
          <label htmlFor="releaseDate" className="form-label">
            Release Date
          </label>
          <input
            type="date"
            className="form-control"
            id="releaseDate"
            value={releaseDate}
            onChange={(e) => setReleaseDate(e.target.value)}
            required
          />
        </div>
      </div>

      {/* Product Available Checkbox */}
      <div className="mb-3 form-check">
        <input
          type="checkbox"
          className="form-check-input"
          id="productAvailable"
          checked={productAvailable}
          onChange={(e) => setProductAvailable(e.target.checked)}
        />
        <label className="form-check-label" htmlFor="productAvailable">
          Product is Available
        </label>
      </div>

      {/* Image Upload */}
      <div className="mb-3">
        <label htmlFor="imageFile" className="form-label">
          Product Image
        </label>
        <input
          type="file"
          className="form-control"
          id="imageFile"
          onChange={(e) => setImageFile(e.target.files[0])}
          required={!initialData.id}
        />
        {initialData.id && (
          <small className="form-text text-muted">
            Leave blank to keep the existing image.
          </small>
        )}
      </div>

      <button type="submit" className="btn btn-primary">
        {initialData.id ? "Update Product" : "Add Product"}
      </button>
    </form>
  );
};

export default ProductForm;
