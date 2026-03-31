import { useDispatch, useSelector } from "react-redux";
import { logout } from "../redux/authActions";
import { Link, useNavigate } from "react-router-dom";
import { FiSearch, FiShoppingCart, FiUser } from "react-icons/fi";
import { useState } from "react";

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // AUTH STATE
  const { token } = useSelector((state) => state.auth);

  // CART STATE
  const { items } = useSelector((state) => state.cart);

  // SEARCH STATE
  const [search, setSearch] = useState("");

  const cartCount = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

 const handleSearch = (e) => {
  if (e.key !== "Enter") return;
  if (!search.trim()) return;

  navigate(`/products?search=${encodeURIComponent(search.trim())}`);
  setSearch("");
};

  const handleLogout = () => {
    dispatch(logout());
    setSearch("");
    navigate("/login");
  };

  const handleCartClick = () => {
    if (!token) {
      navigate("/login");
    } else {
      navigate("/cart");
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50">
      {/* TOP PROMO BAR */}
      <div className="bg-black text-white text-sm py-2 px-4 flex justify-center">
        <p>
          Sign up and get 20% off to your first order{" "}
          <Link to="/register" className="underline font-medium">
            Sign Up Now
          </Link>
        </p>
      </div>

      {/* MAIN NAVBAR */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          {/* LEFT */}
          <div className="flex items-center gap-10">
            <Link to="/" className="text-2xl font-extrabold tracking-tight">
              SHOP.CO
            </Link>

            <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-700">
              <Link to="/products" className="hover:text-black">
                Products
              </Link>
            </div>
          </div>

          {/* CENTER SEARCH */}
          <div className="hidden lg:flex flex-1 justify-center px-10">
            <div className="relative w-full max-w-xl">
              <FiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search for products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={handleSearch}
                className="w-full bg-gray-100 rounded-full pl-12 pr-4 py-3 text-sm outline-none focus:ring-2 focus:ring-black"
              />
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex items-center gap-6">
            {/* CART */}
            <button
              onClick={handleCartClick}
              className="relative"
            >
              <FiShoppingCart className="text-xl" />
              {token && cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-black text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* AUTH */}
            {token ? (
              <>
                <Link
                  to="/orders"
                  className="text-sm font-medium hover:text-black"
                >
                  Orders
                </Link>

                <button
                  onClick={handleLogout}
                  className="text-sm font-medium text-white hover:text-red-500"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login">
                <FiUser className="text-xl" />
              </Link>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
