import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

// Create an Axios instance
const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Fetches all products
export const getAllProducts = () => {
  return apiClient.get("/products");
};

// Fetches a single product by its ID
export const getProductById = (id) => {
  return apiClient.get(`/product/${id}`);
};

// Deletes a product by its ID
export const deleteProduct = (id) => {
  return apiClient.delete(`/product/${id}`);
};

// Searches for products by a keyword
export const searchProducts = (keyword) => {
  return apiClient.get(`/products/search`, { params: { keyword } });
};

// Adds a new product (handles multipart/form-data)
export const addProduct = (product, imageFile) => {
  const formData = new FormData();

  // The backend expects a JSON string for the 'product' part
  formData.append(
    "product",
    new Blob([JSON.stringify(product)], { type: "application/json" })
  );
  formData.append("imageFile", imageFile);

  return apiClient.post("/product", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};

// Updates an existing product (handles multipart/form-data)
export const updateProduct = (id, product, imageFile) => {
  const formData = new FormData();

  formData.append(
    "product",
    new Blob([JSON.stringify(product)], { type: "application/json" })
  );
  formData.append("imageFile", imageFile);

  return apiClient.put(`/product/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
};
