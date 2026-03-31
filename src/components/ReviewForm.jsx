import { useState } from "react";
import { useSelector } from "react-redux";
import API from "../services/api";
import { FaStar } from "react-icons/fa";

const ReviewForm = ({ productId, onReviewAdded }) => {
  const { token } = useSelector((state) => state.auth);

  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [loading, setLoading] = useState(false);

  if (!token) {
    return (
      <p className="text-sm text-gray-500">
        Please login to write a review.
      </p>
    );
  }

  const submitReview = async (e) => {
    e.preventDefault();
    setLoading(true);

    await API.post(`/products/${productId}/reviews`, {
      rating,
      comment,
    });

    setComment("");
    setRating(5);
    setLoading(false);
    onReviewAdded(); 
  };

  return (
    <form onSubmit={submitReview} className="border p-5 rounded-lg mb-10">
      <h3 className="font-semibold mb-4">Write a Review</h3>

      
      <div className="flex gap-1 mb-4">
        {[1,2,3,4,5].map((num) => (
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
        placeholder="Write your review..."
        className="w-full border p-3 text-sm mb-4"
        required
      />

      <button
        disabled={loading}
        className="bg-black text-white px-6 py-2 rounded-full text-sm"
      >
        {loading ? "Submitting..." : "Submit Review"}
      </button>
    </form>
  );
};

export default ReviewForm;
