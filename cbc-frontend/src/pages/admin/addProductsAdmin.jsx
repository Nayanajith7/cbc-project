import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import UploadFile from "../../assets/utils/mediaUpload";

export default function AddProductsAdmin() {

  const navigate = useNavigate();

  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    productId: "",
    name: "",
    altName: "",
    lablledPrice: "",
    price: "",
    description: "",
    stock: "",
    isAvailable: "true",
    category: "cosmetics"
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  async function handleSubmit() {

    try {

      setIsLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        window.location.href = "/login";
        return;
      }

      // upload images to supabase
      const promisesArray = [];

      for (let i = 0; i < images.length; i++) {
        promisesArray.push(UploadFile(images[i]));
      }

      const imageUrls = await Promise.all(promisesArray);

      const productData = {
        productId: formData.productId,
        name: formData.name,
        altName: formData.altName
          ? formData.altName.split(",").map(n => n.trim())
          : [],
        lablledPrice: Number(formData.lablledPrice),
        price: Number(formData.price),
        image: imageUrls,
        description: formData.description,
        stock: Number(formData.stock),
        isAvailable: formData.isAvailable === "true",
        category: formData.category
      };

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/products`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);

      navigate("/admin/products");

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Failed to add product"
      );

    } finally {
      setIsLoading(false);
    }

  }

  return (

    <div className="w-full min-h-screen flex justify-center items-center bg-gray-100 p-6">

      {/* Full-screen loading overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-50">
          <div className="w-16 h-16 border-4 border-white border-t-green-400 rounded-full animate-spin"></div>
          <p className="mt-4 text-white text-lg font-semibold">Uploading product...</p>
        </div>
      )}

      <div className="w-full max-w-[800px] bg-white border rounded-xl p-10 shadow">

        <h1 className="text-2xl font-bold mb-6 text-center">
          Add New Product
        </h1>

        <div className="flex flex-wrap gap-4">

          <div className="flex flex-col flex-1 min-w-[250px]">
            <label className="font-semibold">Product ID</label>
            <input
              type="text"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col flex-1 min-w-[250px]">
            <label className="font-semibold">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="font-semibold">Alternative Names</label>
            <input
              type="text"
              name="altName"
              value={formData.altName}
              onChange={handleChange}
              placeholder="name1, name2"
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col flex-1">
            <label className="font-semibold">Labelled Price</label>
            <input
              type="number"
              name="lablledPrice"
              value={formData.lablledPrice}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col flex-1">
            <label className="font-semibold">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="font-semibold">Upload Images</label>
            <input
              type="file"
              multiple
              onChange={(e) => setImages(Array.from(e.target.files))}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col w-full">
            <label className="font-semibold">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="border p-2 rounded h-[100px]"
            />
          </div>

          <div className="flex flex-col flex-1">
            <label className="font-semibold">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex flex-col flex-1">
            <label className="font-semibold">Availability</label>
            <select
              name="isAvailable"
              value={formData.isAvailable}
              onChange={handleChange}
              className="border p-2 rounded"
            >
              <option value="true">Available</option>
              <option value="false">Not Available</option>
            </select>
          </div>

          <div className="flex flex-col w-full">
            <label className="font-semibold">Category</label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="border p-2 rounded"
            >
              <option value="cosmetics">Cosmetics</option>
              <option value="facewash">Face Wash</option>
              <option value="soap">Soap</option>
              <option value="fragrance">Fragrance</option>
            </select>
          </div>

        </div>

        <div className="flex justify-center gap-4 mt-8">

          <Link
            to="/admin/products"
            className="bg-black text-white px-6 py-2 rounded"
          >
            Cancel
          </Link>

          <button
            onClick={handleSubmit}
            disabled={isLoading}
            className="bg-green-600 text-white px-6 py-2 rounded flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Uploading...
              </>
            ) : (
              "Add Product"
            )}
          </button>

        </div>

      </div>

    </div>

  );
}