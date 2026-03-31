import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import { FiArrowLeft } from "react-icons/fi";

const Checkout = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);

  const total = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (!token) {
    navigate("/login");
    return null;
  }

  const placeOrder = async () => {
    try {
      const orderItems = items.map((item) => ({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        quantity: item.quantity,
      }));

      await API.post("/orders", {
        items: orderItems,
        total: Number(total),
      });

      dispatch({ type: "CLEAR_CART" });
      localStorage.removeItem("cartItems");

      navigate("/orders");
    } catch (error) {
      console.error(error);
      alert("Failed to place order");
    }
  };

  return (
    <div className="pt-[140px] max-w-4xl mx-auto px-6">

      
      <button
        onClick={() => navigate("/cart")}
        className="flex items-center gap-2 text-sm text-white hover:text-black mb-6"
      >
        <FiArrowLeft />
        Back to Cart
      </button>

      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <div className="border rounded-lg p-6 mb-6">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex justify-between mb-3"
          >
            <span>
              {item.name} × {item.quantity}
            </span>
            <span>
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}

        <hr className="my-4" />

        <div className="flex justify-between font-semibold text-lg">
          <span>Total</span>
          <span>₹{total}</span>
        </div>
      </div>

      {/* ACTION BUTTONS */}
      <div className="flex justify-end gap-4">
        <button
          onClick={() => navigate("/cart")}
          className="border border-black px-6 py-3 rounded hover:bg-black hover:text-white transition"
        >
          Back
        </button>

        <button
          onClick={placeOrder}
          className="bg-black text-white px-6 py-3 rounded hover:bg-gray-800 transition"
        >
          Place Order
        </button>
      </div>
    </div>
  );
};

export default Checkout;
