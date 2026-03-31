import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import API from "../services/api";

const ProductFilters = () => {
  const [params, setParams] = useSearchParams();
  const [categories, setCategories] = useState([]);

  const selectedCategory = params.get("category");

  const updateParam = (key, value) => {
    const newParams = new URLSearchParams(params);
    newParams.set(key, value);
    setParams(newParams);
  };

  const clearFilters = () => {
    setParams({});
  };

  // ✅ FETCH CATEGORIES
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/categories");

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

  return (
    <aside className="w-64 hidden md:block">
      <div className="bg-white border rounded-2xl p-5 sticky top-[160px]">

        <h3 className="font-semibold text-lg mb-6">Filters</h3>

        {/* CATEGORY */}
        <div className="mb-8">
          <h4 className="font-medium mb-3">Category</h4>

          <div className="flex flex-col gap-2">
            {categories.length > 0 ? (
              categories.map((cat) => {
                const isActive = selectedCategory === cat.slug;

                return (
                  <button
                    key={cat.id}
                    onClick={() => updateParam("category", cat.slug)}
                    className={`px-4 py-2 rounded-full text-sm text-left transition
                      ${
                        isActive
                          ? "bg-black text-white"
                          : "bg-gray-100 hover:bg-black hover:text-white text-black"
                      }`}
                  >
                    {cat.name}
                  </button>
                );
              })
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
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition text-black"
            >
              ₹0 – ₹500
            </button>

            <button
              onClick={() => {
                updateParam("minPrice", 500);
                updateParam("maxPrice", 1500);
              }}
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition text-black"
            >
              ₹500 – ₹1500
            </button>

            <button
              onClick={() => {
                updateParam("minPrice", 1500);
                updateParam("maxPrice", 5000);
              }}
              className="px-4 py-2 rounded-full text-sm bg-gray-100 hover:bg-black hover:text-white transition text-black"
            >
              ₹1500+
            </button>
          </div>
        </div>

        {/* CLEAR */}
        <button
          onClick={clearFilters}
          className="w-full border border-black py-2 rounded-full text-sm hover:bg-black hover:text-white transition"
        >
          Clear Filters
        </button>
      </div>
    </aside>
  );
};

export default ProductFilters;