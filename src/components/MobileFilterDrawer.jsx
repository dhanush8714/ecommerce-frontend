import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiX } from "react-icons/fi";
import API from "../services/api";

const MobileFilterDrawer = ({ isOpen, onClose }) => {
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState([]);

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(params);
    newParams.set(key, value);
    setParams(newParams);
  };

  const clearFilters = () => {
    setParams({});
    onClose();
  };

  // ✅ FETCH CATEGORIES FROM BACKEND
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories");

        // ✅ SAFE HANDLING
        if (Array.isArray(res.data.categories)) {
          setCategories(res.data.categories);
        } else {
          setCategories([]);
        }

      } catch (error) {
        console.error("Category fetch error:", error);
        setCategories([]);
      }
    };

    fetchCategories();
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40">
      {/* DRAWER */}
      <div className="absolute right-0 top-0 h-full w-80 bg-white p-5 animate-slideIn">

        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold">Filters</h3>
          <button onClick={onClose}>
            <FiX className="text-xl" />
          </button>
        </div>

        {/* CATEGORY */}
        <div className="mb-8">
          <h4 className="font-medium mb-3">Category</h4>

          <div className="flex flex-col gap-2">
            {categories.length > 0 ? (
              categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => updateParam("category", cat.slug)}
                  className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition"
                >
                  {cat.name}
                </button>
              ))
            ) : (
              <p className="text-sm text-gray-500">No categories</p>
            )}
          </div>
        </div>

        {/* PRICE */}
        <div className="mb-8">
          <h4 className="font-medium mb-3">Price</h4>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                updateParam("minPrice", 0);
                updateParam("maxPrice", 500);
              }}
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition"
            >
              ₹0 – ₹500
            </button>

            <button
              onClick={() => {
                updateParam("minPrice", 500);
                updateParam("maxPrice", 1500);
              }}
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition"
            >
              ₹500 – ₹1500
            </button>

            <button
              onClick={() => {
                updateParam("minPrice", 1500);
                updateParam("maxPrice", 5000);
              }}
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition"
            >
              ₹1500+
            </button>
          </div>
        </div>

        {/* ACTIONS */}
        <div className="flex gap-3 mt-auto">
          <button
            onClick={clearFilters}
            className="flex-1 border border-black py-2 rounded-full text-sm"
          >
            Clear
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-black text-white py-2 rounded-full text-sm"
          >
            Apply
          </button>
        </div>
      </div>
    </div>
  );
};

export default MobileFilterDrawer;