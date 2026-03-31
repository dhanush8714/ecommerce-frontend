import { useEffect, useState } from "react";
import { fetchCategories } from "../services/categoryService";
import CategoryCard from "./CategoryCard";

const CategoriesSection = () => {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const loadCategories = async () => {
      try {
        const res = await fetchCategories();

        console.log("API RESPONSE:", res); // 🔍 debug

        // ✅ Safe handling
        if (res && res.data && Array.isArray(res.data.categories)) {
          setCategories(res.data.categories);
        } else {
          setCategories([]);
        }
      } catch (error) {
        console.error("Error fetching categories:", error);
        setCategories([]);
      }
    };

    loadCategories();
  }, []);

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-bold mb-8">
        Browse by Dress Style
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories.length > 0 ? (
          categories.map((cat) => (
            <CategoryCard key={cat.id} category={cat} />
          ))
        ) : (
          <p>No categories available</p>
        )}
      </div>
    </section>
  );
};

export default CategoriesSection;