"use client";

import { productCategories } from "@/constants";
import { CloudUpload } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";

interface FormData {
  name: string;
  description: string;
  category: string;
  price: number;
}

const AddProduct = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const [formData, setFormData] = useState<FormData>({
    name: "",
    description: "",
    category: "",
    price: 0,
  });

  const handleFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = () => {
    const file = fileInputRef.current?.files?.[0];
    if (file) {
      setFile(file);
      setPreviewImage(URL.createObjectURL(file));
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);

    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile) {
      setFile(droppedFile);
      setPreviewImage(URL.createObjectURL(droppedFile));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("price", String(formData.price));
    fd.append("category", formData.category);
    fd.append("description", formData.description);
    fd.append("rating", "5");

    if (file) {
      fd.append("image", file);
    }

    try {
      const response = await fetch("http://localhost:4200/products", {
        method: "POST",
        body: fd,
      });
      const data = await response.json();
      console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <form className="text-slate-500 mb-28" onSubmit={handleSubmit}>
      <h1 className="text-2xl">
        Add New <span className="text-slate-800 font-medium">Products</span>
      </h1>

      <p className="mt-7">Product Image</p>

      <div className="flex gap-3 mt-4">
        <div
          className={`flex items-center justify-center bg-[#f1f5f9] h-15 w-[130px] 
            border border-slate-200 rounded cursor-pointer transition
            ${dragActive ? "bg-slate-300 border-slate-400" : ""}
          `}
          onClick={handleFileClick}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          {previewImage ? (
            <Image
              className="h-15 rounded"
              src={previewImage}
              width={130}
              height={50}
              alt=""
            />
          ) : (
            <CloudUpload className="text-slate-400" />
          )}

          <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 my-6">
        Name
        <input
          type="text"
          className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded"
          placeholder="Enter Product Name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="flex flex-col gap-2 my-6">
        Description
        <textarea
          className="w-full max-w-sm p-2 px-4 outline-none border border-slate-200 rounded resize-none"
          rows={5}
          placeholder="Enter Product Description"
          value={formData.description}
          onChange={(e) =>
            setFormData({ ...formData, description: e.target.value })
          }
        ></textarea>
      </div>

      <div className="flex flex-col gap-2">
        Price ($)
        <input
          type="number"
          className="w-full max-w-45 p-2 px-4 outline-none border border-slate-200 rounded"
          placeholder="0"
          value={formData.price}
          onChange={(e) =>
            setFormData({ ...formData, price: Number(e.target.value) })
          }
        />
      </div>

      <select
        className="w-full max-w-sm p-2 px-4 my-6 outline-none border border-slate-200 rounded"
        value={formData.category}
        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
      >
        <option value="">Select a Category</option>
        {productCategories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>
      <div>
        <button
          className="bg-slate-800 text-white px-6 mt-7 py-2 hover:bg-slate-900 rounded transition"
          type="submit"
        >
          Add Product
        </button>
      </div>
    </form>
  );
};

export default AddProduct;
