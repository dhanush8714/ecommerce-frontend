import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../redux/productActions";
import ProductCard from "../components/ProductCard";
import ProductFilters from "../components/ProductFilters";

const Products = () => {
  const dispatch = useDispatch();
  const [params] = useSearchParams();

  const { products = [], loading } = useSelector((state) => state.products);

  useEffect(() => {
    const filters = Object.fromEntries(params.entries());
    dispatch(fetchProducts(filters));
  }, [dispatch, params]);

  // ✅ Ensure products is always array
  const productList = Array.isArray(products)
    ? products
    : products?.products || [];

  if (loading) {
    return (
      <div className="pt-[140px] text-center">
        <h2 className="text-lg font-medium">Loading products…</h2>
      </div>
    );
  }

  return (
    <div className="pt-[140px] bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 flex gap-8">
        {/* FILTERS */}
        <ProductFilters />

        {/* PRODUCTS */}
        <div className="flex-1">
          {productList.length === 0 ? (
            <p className="text-gray-500">No products found.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {productList.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Products;