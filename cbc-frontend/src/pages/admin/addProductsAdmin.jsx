
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function AddProductsAdmin() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    productId: "",
    name: "",
    altName: "",
    lablledPrice: "",
    price: "",
    image: "",
    description: "",
    stock: "",
    isAvailable: "true",
    category: "cosmetics"
  });

  function handleChange(e){
    const {name,value} = e.target;
    setFormData((prev)=>({...prev,[name]:value}))
  }

  async function handleSubmit(){

    const token = localStorage.getItem("token");

    if(!token){
      window.location.href="/login";
      return;
    }

    const productData = {
      productId : formData.productId,
      name : formData.name,
      altName : formData.altName
        ? formData.altName.split(",").map(n => n.trim())
        : [],
      lablledPrice : Number(formData.lablledPrice),
      price : Number(formData.price),
      image : formData.image ? [formData.image] : [],
      description : formData.description,
      stock : Number(formData.stock),
      isAvailable : formData.isAvailable === "true",
      category : formData.category
    };

    try{

      const response = await axios.post(
        `${import.meta.env.VITE_BACKEND_URL}/api/products`,
        productData,
        {
          headers:{
            Authorization:`Bearer ${token}`
          }
        }
      );

      alert(response.data.message);
      navigate("/admin/products");

    }catch(error){

      console.log(error.response?.data || error.message);

      alert(
        error.response?.data?.message ||
        "Failed to add product"
      );
    }
  }

  return (
    <div className="w-full min-h-screen flex justify-center items-center bg-gray-50 p-4">

      <div className="w-full max-w-[800px] border border-gray-400 rounded-xl p-10 bg-white shadow-sm">

        <div className="flex flex-wrap gap-4">

          <div className="flex-1 min-w-[250px] flex flex-col">
            <label className="font-bold text-sm">Product ID</label>
            <input
              type="text"
              name="productId"
              value={formData.productId}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex-1 min-w-[250px] flex flex-col">
            <label className="font-bold text-sm">Product Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="w-full flex flex-col">
            <label className="font-bold text-sm">Alternative Names</label>
            <input
              type="text"
              name="altName"
              value={formData.altName}
              onChange={handleChange}
              className="border p-2 rounded"
              placeholder="name1, name2"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="font-bold text-sm">Labelled Price</label>
            <input
              type="number"
              name="lablledPrice"
              value={formData.lablledPrice}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="font-bold text-sm">Price</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="w-full flex flex-col">
            <label className="font-bold text-sm">Image URL</label>
            <input
              type="text"
              name="image"
              value={formData.image}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="w-full flex flex-col">
            <label className="font-bold text-sm">Description</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="border p-2 rounded h-[100px]"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="font-bold text-sm">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="border p-2 rounded"
            />
          </div>

          <div className="flex-1 flex flex-col">
            <label className="font-bold text-sm">Is Available</label>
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

          <div className="w-full flex flex-col">
            <label className="font-bold text-sm">Category</label>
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
            className="w-[180px] h-[45px] bg-black text-white rounded flex items-center justify-center"
          >
            Cancel
          </Link>

          <button
            onClick={handleSubmit}
            className="w-[180px] h-[45px] bg-green-600 text-white rounded"
          >
            Add Product
          </button>

        </div>

      </div>

    </div>
  );
}

