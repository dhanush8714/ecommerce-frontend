import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartActions";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-2xl border hover:shadow-xl transition-all duration-300 group">
      
      {/* IMAGE */}
      <Link to={`/products/${product.id}`}>
        <div className="overflow-hidden rounded-t-2xl">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
      </Link>

      {/* CONTENT */}
      <div className="p-4 flex flex-col gap-3">
        <h3 className="text-sm font-medium leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p className="text-lg font-bold">₹{product.price}</p>

        {/* BUTTONS */}
        <div className="flex gap-2 mt-2">
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex-1 bg-black text-white py-2 rounded-full text-sm hover:bg-gray-800 transition"
          >
            Add to Cart
          </button>

          <Link
            to={`/products/${product.id}`}
            className="flex-1 border border-black text-black py-2 rounded-full text-sm text-center hover:bg-black hover:text-white transition"
          >
            View
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
