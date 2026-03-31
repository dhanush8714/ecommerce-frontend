import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();

    try {
      dispatch({ type: "AUTH_REQUEST" });

      const { data } = await API.post("/auth/login", {
        email,
        password,
      });

      dispatch({
        type: "AUTH_SUCCESS",
        payload: data,
      });

      localStorage.setItem("token", data.token);
    } catch (error) {
      dispatch({
        type: "AUTH_FAIL",
        payload:
          error.response?.data?.message || "Invalid email or password",
      });
    }
  };

  return (
    <div className="pt-[140px] min-h-screen flex items-center justify-center">
      <form
        onSubmit={submitHandler}
        className="w-full max-w-md border p-8 rounded-lg"
      >
        <h2 className="text-2xl font-bold mb-6 text-center">
          Login
        </h2>

        <input
          type="email"
          placeholder="Email address"
          className="w-full border p-3 mb-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full border p-3 mb-6"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded"
        >
          Login
        </button>

        <p className="text-sm text-center mt-4">
          Don’t have an account?{" "}
          <Link to="/register" className="underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
