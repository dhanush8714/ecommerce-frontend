import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../redux/productActions";
import CategoriesSection from "../components/CategoriesSection";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const dispatch = useDispatch();

  const { products = [] } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // ✅ Ensure products is always array
  const productList = Array.isArray(products)
    ? products
    : products?.products || [];

  const newArrivals = productList.slice(0, 4);
  const topSelling = productList.slice(4, 8);

  return (
    <div className="container">
      <div className="pt-[140px]">
        {/* HERO SECTION */}
        <section className="bg-[#f6f4f3]">
          <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* LEFT */}
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
                FIND CLOTHES <br />
                THAT MATCHES <br />
                YOUR STYLE
              </h1>

              <p className="text-gray-600 mb-8 max-w-md">
                Browse through our diverse range of meticulously crafted garments,
                designed to bring out your individuality and cater to your sense of style.
              </p>

              <Link
                to="/products"
                className="inline-block bg-black text-white px-8 py-3 rounded-full mb-10"
              >
                SHOP NOW
              </Link>

              {/* STATS */}
              <div className="flex flex-wrap gap-10">
                <div>
                  <h3 className="text-2xl font-bold">200+</h3>
                  <p className="text-sm text-gray-500">International Brands</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">2,000+</h3>
                  <p className="text-sm text-gray-500">High-Quality Products</p>
                </div>

                <div>
                  <h3 className="text-2xl font-bold">30,000+</h3>
                  <p className="text-sm text-gray-500">Happy Customers</p>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div>
              <img
                src="/image/hero_img.png"
                alt="Fashion Models"
                className="w-full object-contain"
              />
            </div>
          </div>
        </section>

        {/* BRAND STRIP */}
        <div className="bg-black py-6">
          <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-white text-xl font-semibold tracking-wide">
            <span>VERSACE</span>
            <span>ZARA</span>
            <span>GUCCI</span>
            <span>PRADA</span>
            <span>Calvin Klein</span>
          </div>
        </div>
      </div>

      {/* CATEGORIES */}
      <CategoriesSection />

      {/* NEW ARRIVALS */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-extrabold text-center mb-12">
          NEW ARRIVALS
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {newArrivals.length > 0 ? (
            newArrivals.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products available</p>
          )}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-block border px-8 py-2 rounded-full text-sm hover:bg-black hover:text-white transition"
          >
            View All
          </Link>
        </div>
      </section>

      {/* TOP SELLING */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-t">
        <h2 className="text-3xl font-extrabold text-center mb-12">
          TOP SELLING
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {topSelling.length > 0 ? (
            topSelling.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          ) : (
            <p>No products available</p>
          )}
        </div>

        <div className="text-center mt-10">
          <Link
            to="/products"
            className="inline-block border px-8 py-2 rounded-full text-sm hover:bg-black hover:text-white transition"
          >
            View All
          </Link>
        </div>
      </section>
    </div>
  );
}