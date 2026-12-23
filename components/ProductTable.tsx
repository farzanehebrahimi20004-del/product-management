
"use client";

import { useEffect, useRef, useState } from "react";
import { filterProducts } from "@/utils/productUtils";
import { sortProducts } from "@/utils/productSort";

// اطلاعات هر محصول
type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  image: string;
};

// محصولات اولیه
const initialProducts: Product[] = [
  {
    id: 1,
    name: "iPhone 15 Pro",
    category: "Electronics",
    price: 1200,
    stock: 15,
    image: "https://placehold.co/100x100?text=iPhone",
  },
  {
    id: 2,
    name: "MacBook Air",
    category: "Electronics",
    price: 1800,
    stock: 8,
    image: "https://placehold.co/100x100?text=MacBook",
  },
  {
    id: 3,
    name: "Headphones",
    category: "Accessories",
    price: 150,
    stock: 0,
    image: "https://placehold.co/100x100?text=Headphones",
  },
];

export default function ProductTable({
  searchTerm,
  isDarkMode,
}: {
  searchTerm: string;
  isDarkMode: boolean;
}) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [isLoaded, setIsLoaded] = useState(false);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // صفحه‌بندی
  const [currentPage, setCurrentPage] = useState(1);
  const productsPerPage = 5;

  // وضعیت فرم
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<number | null>(null);

  const [toast, setToast] = useState("");
  const [newName, setNewName] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newCategory, setNewCategory] = useState("Electronics");
  const [newStock, setNewStock] = useState("");
  const [newImage, setNewImage] = useState("");

  // مدیریت زمان نمایش اعلان
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = (message: string) => {
    setToast(message);

    if (toastTimer.current) {
      clearTimeout(toastTimer.current);
    }

    toastTimer.current = setTimeout(() => {
      setToast("");
      toastTimer.current = null;
    }, 3000);
  };

  // پاک کردن تایمر هنگام خروج از کامپوننت
  useEffect(() => {
    return () => {
      if (toastTimer.current) {
        clearTimeout(toastTimer.current);
      }
    };
  }, []);

  // خواندن اطلاعات از LocalStorage
  useEffect(() => {
    const savedProducts = localStorage.getItem("products");

    if (savedProducts) {
      try {
        const parsedProducts: unknown = JSON.parse(savedProducts);

        if (Array.isArray(parsedProducts)) {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setProducts(parsedProducts as Product[]);
        }
      } catch {
        console.error("Could not load saved products.");
      }
    }

    setIsLoaded(true);
  }, []);

  // ذخیره اطلاعات در LocalStorage
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem("products", JSON.stringify(products));
    }
  }, [products, isLoaded]);

  // افزودن یا ویرایش محصول
  const handleAddProduct = () => {
    if (!newName.trim()) {
      alert("Please enter product name.");
      return;
    }

    if (
      newPrice.trim() === "" ||
      !Number.isFinite(Number(newPrice)) ||
      Number(newPrice) <= 0
    ) {
      alert("Price must be greater than zero.");
      return;
    }

    if (
      newStock.trim() === "" ||
      !Number.isInteger(Number(newStock)) ||
      Number(newStock) < 0
    ) {
      alert("Stock must be a non-negative whole number.");
      return;
    }

    const newProduct: Product = {
      id: editingProductId ?? Date.now(),
      name: newName.trim(),
      category: newCategory,
      price: Number(newPrice),
      stock: Number(newStock),
      image: newImage.trim() || "📦",
    };

    if (editingProductId !== null) {
      setProducts((currentProducts) =>
        currentProducts.map((product) =>
          product.id === editingProductId ? newProduct : product
        )
      );
    } else {
      setProducts((currentProducts) => [
        ...currentProducts,
        newProduct,
      ]);

      setCurrentPage(1);
    }

    setNewName("");
    setNewPrice("");
    setNewCategory("Electronics");
    setNewStock("");
    setNewImage("");
    setEditingProductId(null);
    setIsModalOpen(false);

    showToast(
      editingProductId !== null
        ? "Product updated successfully!"
        : "Product added successfully!"
    );
  };

  // ویرایش محصول
  const handleEditProduct = (product: Product) => {
    setEditingProductId(product.id);
    setNewName(product.name);
    setNewPrice(String(product.price));
    setNewCategory(product.category);
    setNewStock(String(product.stock));
    setNewImage(product.image);
    setIsModalOpen(true);
  };

  // حذف محصول
  const handleDeleteProduct = (productId: number) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (confirmDelete) {
      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) => product.id !== productId
        )
      );

      showToast("Product deleted successfully!");
    }
  };

  // جست‌وجو، فیلتر و مرتب‌سازی
  const filteredProducts = sortProducts(
    filterProducts(products, searchTerm, selectedCategory),
    sortOrder
  ) as Product[];

  // محاسبه تعداد صفحات
  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / productsPerPage)
  );

  // جلوگیری از نمایش شماره صفحه نامعتبر
  const displayCurrentPage = Math.min(currentPage, totalPages);

  // محاسبه محدوده محصولات صفحه فعلی
  const indexOfLastProduct = displayCurrentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

  const currentProducts = filteredProducts.slice(
    indexOfFirstProduct,
    indexOfLastProduct
  );

  // دسته‌بندی‌های محصولات
  const categories = [
    "All",
    ...Array.from(
      new Set(products.map((product) => product.category))
    ),
  ];

  // آمار محصولات
  const totalProducts = products.length;

  const inStockProducts = products.filter(
    (product) => product.stock > 0
  ).length;

  const outOfStockProducts = products.filter(
    (product) => product.stock === 0
  ).length;

  const totalCategories = categories.length - 1;

  // کلاس‌های مشترک ورودی‌های فرم
  const inputClass = `w-full rounded-lg border px-4 py-2 outline-none focus:border-blue-500 ${
    isDarkMode
      ? "border-gray-600 bg-gray-700 text-white placeholder:text-gray-400"
      : "border-gray-300 bg-white text-gray-800 placeholder:text-gray-400"
  }`;

  return (
    <div
      className={`mt-8 overflow-x-auto rounded-xl p-6 shadow-sm ${
        isDarkMode
          ? "bg-gray-800 text-white"
          : "bg-white text-gray-900"
      }`}
    >
      {/* اعلان موفقیت */}
      {toast && (
        <div className="fixed right-5 top-5 z-[100] rounded-lg bg-green-600 px-6 py-3 text-white shadow-lg">
          {toast}
        </div>
      )}

      {/* کارت‌های آماری */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className={`rounded-xl p-5 shadow-sm ${
          isDarkMode ? "bg-gray-700" : "bg-gray-50"
        }`}>
          <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
            Total Products
          </p>
          <p className={`mt-2 text-2xl font-bold ${
            isDarkMode ? "text-white" : "text-gray-800"
          }`}>
            {totalProducts}
          </p>
        </div>

        <div className={`rounded-xl p-5 shadow-sm ${
          isDarkMode ? "bg-gray-700" : "bg-gray-50"
        }`}>
          <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
            In Stock
          </p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {inStockProducts}
          </p>
        </div>

        <div className={`rounded-xl p-5 shadow-sm ${
          isDarkMode ? "bg-gray-700" : "bg-gray-50"
        }`}>
          <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
            Out of Stock
          </p>
          <p className="mt-2 text-2xl font-bold text-red-600">
            {outOfStockProducts}
          </p>
        </div>

        <div className={`rounded-xl p-5 shadow-sm ${
          isDarkMode ? "bg-gray-700" : "bg-gray-50"
        }`}>
          <p className={isDarkMode ? "text-gray-300" : "text-gray-500"}>
            Total Categories
          </p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {totalCategories}
          </p>
        </div>
      </div>

      {/* فرم افزودن و ویرایش محصول */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div
            className={`w-full max-w-md rounded-xl p-6 shadow-xl ${
              isDarkMode
                ? "bg-gray-800 text-white"
                : "bg-white text-gray-900"
            }`}
          >
            <div className="mb-6 flex items-center justify-between">
              <h2 className={`text-xl font-bold ${
                isDarkMode ? "text-white" : "text-gray-800"
              }`}>
                {editingProductId !== null
                  ? "Edit Product"
                  : "Add New Product"}
              </h2>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  setEditingProductId(null);
                }}
                className={`text-2xl ${
                  isDarkMode
                    ? "text-gray-300 hover:text-white"
                    : "text-gray-500 hover:text-gray-800"
                }`}
              >
                ×
              </button>
            </div>

            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault();
                handleAddProduct();
              }}
            >
              <input
                type="text"
                placeholder="Product Name"
                value={newName}
                onChange={(event) => setNewName(event.target.value)}
                className={inputClass}
              />

              <input
                type="number"
                min="0.01"
                step="any"
                placeholder="Price"
                value={newPrice}
                onChange={(event) => setNewPrice(event.target.value)}
                className={inputClass}
              />

              <select
                value={newCategory}
                onChange={(event) => setNewCategory(event.target.value)}
                className={inputClass}
              >
                <option value="Electronics">Electronics</option>
                <option value="Accessories">Accessories</option>
                <option value="Clothing">Clothing</option>
                <option value="Fashion">Fashion</option>
                <option value="Home & Living">Home & Living</option>
              </select>

              <input
                type="number"
                min="0"
                step="1"
                placeholder="Stock"
                value={newStock}
                onChange={(event) => setNewStock(event.target.value)}
                className={inputClass}
              />

              <input
                type="url"
                placeholder="Product Image URL (optional)"
                value={newImage}
                onChange={(event) => setNewImage(event.target.value)}
                className={inputClass}
              />

              <button
                type="submit"
                className="w-full rounded-lg bg-blue-600 py-2 text-white hover:bg-blue-700"
              >
                {editingProductId !== null
                  ? "Save Changes"
                  : "Add Product"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* عنوان و تعداد محصولات */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className={`text-xl font-bold ${
            isDarkMode ? "text-white" : "text-gray-800"
          }`}>
            All Products
          </h2>

          <p className={`mt-1 text-sm ${
            isDarkMode ? "text-gray-300" : "text-gray-500"
          }`}>
            Manage your product inventory
          </p>

          <p className="mt-2 text-sm font-medium text-blue-600">
            Total Products: {products.length}
          </p>
        </div>

        <button
          onClick={() => {
            setEditingProductId(null);
            setNewName("");
            setNewPrice("");
            setNewCategory("Electronics");
            setNewStock("");
            setNewImage("");
            setIsModalOpen(true);
          }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          + Add Product
        </button>
      </div>

      {/* فیلتر و مرتب‌سازی */}
      <div className="mb-6 flex flex-wrap gap-4">
        <select
          value={selectedCategory}
          onChange={(event) => {
            setSelectedCategory(event.target.value);
            setCurrentPage(1);
          }}
          className={`rounded-lg border px-4 py-2 outline-none focus:border-blue-500 ${
            isDarkMode
              ? "border-gray-600 bg-gray-700 text-white"
              : "border-gray-300 bg-white text-gray-800"
          }`}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category === "All" ? "All Categories" : category}
            </option>
          ))}
        </select>

        <select
          value={sortOrder}
          onChange={(event) => {
            setSortOrder(event.target.value);
            setCurrentPage(1);
          }}
          className={`rounded-lg border px-4 py-2 outline-none focus:border-blue-500 ${
            isDarkMode
              ? "border-gray-600 bg-gray-700 text-white"
              : "border-gray-300 bg-white text-gray-800"
          }`}
        >
          <option value="default">Default Sorting</option>
          <option value="low-high">Price: Low to High</option>
          <option value="high-low">Price: High to Low</option>
          <option value="name-a-z">Name: A to Z</option>
          <option value="name-z-a">Name: Z to A</option>
        </select>
      </div>

      {/* جدول محصولات */}
      <table className="w-full min-w-[700px] text-left">
        <thead>
          <tr
            className={`border-b text-sm ${
              isDarkMode
                ? "border-gray-600 text-gray-300"
                : "border-gray-200 text-gray-500"
            }`}
          >
            <th className="p-4">Product</th>
            <th className="p-4">Category</th>
            <th className="p-4">Price</th>
            <th className="p-4">Stock</th>
            <th className="p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredProducts.length > 0 ? (
            currentProducts.map((product) => (
              <tr
                key={product.id}
                className={`border-b ${
                  isDarkMode
                    ? "border-gray-700"
                    : "border-gray-200"
                }`}
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-lg ${
                        isDarkMode ? "bg-gray-700" : "bg-gray-100"
                      }`}
                    >
                      {product.image.startsWith("http") ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full rounded-lg object-cover"
                          />
                        </>
                      ) : (
                        <span className="text-2xl">
                          {product.image}
                        </span>
                      )}
                    </div>

                    <span className={`font-medium ${
                      isDarkMode ? "text-white" : "text-gray-800"
                    }`}>
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className={`p-4 ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                  {product.category}
                </td>

                <td className={`p-4 font-medium ${
                  isDarkMode ? "text-white" : "text-gray-800"
                }`}>
                  ${product.price}
                </td>

                <td className={`p-4 ${
                  isDarkMode ? "text-gray-300" : "text-gray-600"
                }`}>
                  {product.stock}
                </td>

                <td className="p-4">
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="rounded-lg bg-blue-100 px-3 py-2 text-sm text-blue-600 hover:bg-blue-200"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteProduct(product.id)}
                      className="rounded-lg bg-red-100 px-3 py-2 text-sm text-red-600 hover:bg-red-200"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={5}
                className={`p-8 text-center ${
                  isDarkMode ? "text-gray-300" : "text-gray-500"
                }`}
              >
                No Products Found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* صفحه‌بندی */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={() => setCurrentPage(displayCurrentPage - 1)}
          disabled={displayCurrentPage === 1}
          className={`rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 ${
            isDarkMode
              ? "border-gray-600 bg-gray-700 text-white hover:bg-gray-600"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Previous
        </button>

        <p className={`text-sm ${
          isDarkMode ? "text-gray-300" : "text-gray-600"
        }`}>
          Page {displayCurrentPage} of {totalPages}
        </p>

        <button
          onClick={() => setCurrentPage(displayCurrentPage + 1)}
          disabled={displayCurrentPage === totalPages}
          className={`rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40 ${
            isDarkMode
              ? "border-gray-600 bg-gray-700 text-white hover:bg-gray-600"
              : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"
          }`}
        >
          Next
        </button>
      </div>
    </div>
  );
}
