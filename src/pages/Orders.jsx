import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import API from "../services/api";

const Orders = () => {
  const { token } = useSelector((state) => state.auth);

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchOrders = async () => {
      try {
        const res = await API.get("/orders");
        const data = res.data;

        // ✅ FIX (IMPORTANT)
        if (Array.isArray(data)) {
          setOrders(data);
        } else if (Array.isArray(data.orders)) {
          setOrders(data.orders);
        } else {
          setOrders([]);
        }

      } catch (error) {
        console.error("Order fetch error:", error);
        setOrders([]);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  // 🔒 redirect if not logged in
  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (loading) {
    return (
      <div className="pt-[140px] text-center">
        <h2 className="text-lg font-medium">
          Loading your orders…
        </h2>
      </div>
    );
  }

  if (!Array.isArray(orders) || orders.length === 0) {
    return (
      <div className="pt-[140px] text-center">
        <h2 className="text-xl font-semibold mb-2">
          No orders yet
        </h2>
        <p className="text-gray-500">
          Your order history will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="pt-[140px] max-w-6xl mx-auto px-6">
      <h1 className="text-2xl font-bold mb-8">
        My Orders
      </h1>

      <div className="space-y-8">
        {orders.map((order) => (
          <div
            key={order.order_id}
            className="border rounded-lg p-6 shadow-sm"
          >
            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
              <div>
                <h3 className="font-semibold text-lg">
                  Order #{order.order_id}
                </h3>
                <p className="text-sm text-gray-500">
                  Placed on{" "}
                  {new Date(order.created_at).toLocaleString()}
                </p>
              </div>

              <span className="bg-green-100 text-green-700 text-sm px-4 py-1 rounded-full">
                Delivered
              </span>
            </div>

            {/* ITEMS */}
            <div className="divide-y">
              {Array.isArray(order.items) &&
                order.items.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 py-4"
                  >
                    <img
                      src={item.image_url || "https://picsum.photos/100"}
                      alt={item.name}
                      className="w-16 h-16 object-cover rounded border"
                      onError={(e) =>
                        (e.target.src = "https://picsum.photos/100")
                      }
                    />

                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-sm text-gray-500">
                        Qty: {item.quantity}
                      </p>
                    </div>

                    <p className="font-medium">
                      ₹{item.price * item.quantity}
                    </p>
                  </div>
                ))}
            </div>

            {/* FOOTER */}
            <div className="flex justify-between items-center mt-4 pt-4 border-t">
              <p className="text-sm text-gray-500">
                Payment Method:{" "}
                <span className="font-medium">Online</span>
              </p>

              <p className="text-lg font-semibold">
                Total: ₹{order.total}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;