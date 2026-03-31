import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import API from "../services/api";
import { addToCart } from "../redux/cartActions";
import { FaStar } from "react-icons/fa";

const ProductDetail = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ SAFE REVIEW FETCH
  const fetchReviews = async () => {
    try {
      const res = await API.get(`/products/${id}/reviews`);
      const data = res.data;

      if (Array.isArray(data)) {
        setReviews(data);
      } else if (Array.isArray(data.reviews)) {
        setReviews(data.reviews);
      } else {
        setReviews([]);
      }
    } catch (error) {
      console.error("Review fetch error:", error);
      setReviews([]);
    }
  };

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        const productRes = await API.get(`/products/${id}`);
        const relatedRes = await API.get(`/products/${id}/related`);
        const reviewRes = await API.get(`/products/${id}/reviews`);

        // ✅ Product
        setProduct(productRes.data);

        // ✅ Related products (safe)
        const relatedData = relatedRes.data;
        if (Array.isArray(relatedData)) {
          setRelatedProducts(relatedData);
        } else if (Array.isArray(relatedData.products)) {
          setRelatedProducts(relatedData.products);
        } else {
          setRelatedProducts([]);
        }

        // ✅ Reviews (FIXED)
        const reviewData = reviewRes.data;
        if (Array.isArray(reviewData)) {
          setReviews(reviewData);
        } else if (Array.isArray(reviewData.reviews)) {
          setReviews(reviewData.reviews);
        } else {
          setReviews([]);
        }

      } catch (error) {
        console.error("Error loading product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/products/${id}/reviews`, {
        rating,
        comment,
      });

      setComment("");
      setRating(5);
      fetchReviews(); // refresh reviews
    } catch (error) {
      console.error("Review submit error:", error);
    }
  };

  const averageRating =
    Array.isArray(reviews) && reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + Number(r.rating || 0), 0) /
          reviews.length
        ).toFixed(1)
      : 0;

  if (loading)
    return <h2 className="pt-[140px] text-center">Loading...</h2>;

  if (!product)
    return <h2 className="pt-[140px] text-center">Product not found</h2>;

  return (
    <div className="pt-[140px] max-w-7xl mx-auto px-6">

      {/* PRODUCT */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <img
          src={product.image_url || "https://picsum.photos/400"}
          alt={product.name}
          className="w-full border rounded-lg object-cover"
          onError={(e) => (e.target.src = "https://picsum.photos/400")}
        />

        <div>
          <h1 className="text-2xl font-bold mb-2">{product.name}</h1>

          {/* RATING */}
          <div className="flex items-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={
                  i < Math.round(averageRating)
                    ? "text-yellow-400"
                    : "text-gray-300"
                }
              />
            ))}
            <span className="text-sm text-gray-500 ml-2">
              {averageRating} ({reviews.length} reviews)
            </span>
          </div>

          <p className="text-gray-600 mb-4">{product.description}</p>
          <p className="text-2xl font-bold mb-6">₹{product.price}</p>

          <button
            onClick={() => dispatch(addToCart(product))}
            className="bg-black text-white px-8 py-3 rounded-full"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* REVIEWS */}
      <div className="mb-20">
        <h2 className="text-xl font-bold mb-6">Customer Reviews</h2>

        {token ? (
          <form onSubmit={submitReview} className="border p-5 rounded-lg mb-8">
            <h3 className="font-semibold mb-3">Write a Review</h3>

            <div className="flex gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((num) => (
                <FaStar
                  key={num}
                  onClick={() => setRating(num)}
                  className={`cursor-pointer ${
                    num <= rating ? "text-yellow-400" : "text-gray-300"
                  }`}
                />
              ))}
            </div>

            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              className="w-full border p-3 text-sm mb-4"
              required
            />

            <button className="bg-black text-white px-6 py-2 rounded-full text-sm">
              Submit Review
            </button>
          </form>
        ) : (
          <p className="text-gray-500 mb-6">
            Please login to write a review.
          </p>
        )}

        {/* ✅ SAFE RENDER */}
        {Array.isArray(reviews) && reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {reviews.map((review) => (
              <div key={review.id} className="border p-5 rounded-lg">
                <p className="font-semibold">{review.customer_name}</p>
                <p>⭐ {review.rating}</p>
                <p>{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p>No reviews yet</p>
        )}
      </div>

      {/* RELATED PRODUCTS */}
      <div className="mb-20">
        <h2 className="text-xl font-bold mb-6">You Might Also Like</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {relatedProducts.map((item) => (
            <Link to={`/products/${item.id}`} key={item.id}>
              <img
                src={item.image_url || "https://picsum.photos/200"}
                alt={item.name}
                className="h-40 w-full object-cover mb-3 rounded"
                onError={(e) => (e.target.src = "https://picsum.photos/200")}
              />
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;