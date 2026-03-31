import { useDispatch, useSelector } from "react-redux";
import {
  increaseQty,
  decreaseQty,
  removeFromCart,
} from "../redux/cartActions";
import { Link, Navigate } from "react-router-dom";

const Cart = () => {
  const dispatch = useDispatch();

 
  const { token } = useSelector((state) => state.auth);


  const { items } = useSelector((state) => state.cart);


  if (!token) {
    return <Navigate to="/login" replace />;
  }

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (items.length === 0) {
    return (
      <div className="pt-[140px] text-center">
        <h2 className="text-xl font-semibold mb-4">
          Your cart is empty
        </h2>
        <Link to="/products" className="underline">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-[140px] max-w-5xl mx-auto px-6">
      <h2 className="text-2xl font-bold mb-6">Shopping Cart</h2>

      {items.map((item) => (
        <div
          key={item.id}
          className="flex items-center gap-6 border-b py-6"
        >
          {/* PRODUCT IMAGE */}
          <img
            src={item.image_url}
            alt={item.name}
            className="w-24 h-24 object-cover rounded border"
          />

          {/* PRODUCT INFO */}
          <div className="flex-1">
            <h4 className="font-medium text-lg">{item.name}</h4>
            <p className="text-sm text-gray-500">
              ₹{item.price} each
            </p>

            {/* QUANTITY CONTROLS */}
            <div className="flex items-center gap-3 mt-3">
              <button
                onClick={() => dispatch(decreaseQty(item.id))}
                className="w-8 h-8 border rounded flex items-center justify-center"
              >
                −
              </button>

              <span className="font-medium">{item.quantity}</span>

              <button
                onClick={() => dispatch(increaseQty(item.id))}
                className="w-8 h-8 border rounded flex items-center justify-center"
              >
                +
              </button>
            </div>
          </div>

          {/* PRICE + REMOVE */}
          <div className="text-right">
            <p className="font-semibold mb-2">
              ₹{item.price * item.quantity}
            </p>

            <button
              onClick={() => dispatch(removeFromCart(item.id))}
              className="text-sm text-red-500"
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {/* TOTAL */}
      <div className="flex justify-between items-center mt-8">
        <h3 className="text-xl font-semibold">
          Total: ₹{total}
        </h3>

        <Link to="/checkout">
          <button className="bg-black text-white px-6 py-3 rounded">
            Proceed to Checkout
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Cart;
