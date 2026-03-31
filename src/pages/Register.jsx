import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import API from "../services/api";

const Register = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token } = useSelector((state) => state.auth);

  // redirect if already logged in
  useEffect(() => {
    if (token) navigate("/");
  }, [token, navigate]);

  const submitHandler = async (e) => {
    e.preventDefault();
    setError("");

    try {
      dispatch({ type: "AUTH_REQUEST" });

      const { data } = await API.post("/auth/register", {
        name,
        email,
        password,
      });

      dispatch({
        type: "AUTH_SUCCESS",
        payload: data,
      });

      // save token
      localStorage.setItem("token", data.token);

      navigate("/");
    } catch (err) {
      setError(
        err.response?.data?.message || "Registration failed"
      );
      dispatch({
        type: "AUTH_FAIL",
        payload: err.response?.data?.message,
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
          Create Account
        </h2>

        {error && (
          <p className="bg-red-100 text-red-600 text-sm p-2 mb-4">
            {error}
          </p>
        )}

        <input
          type="text"
          placeholder="Full Name"
          className="w-full border p-3 mb-4"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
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
          Register
        </button>

        <p className="text-sm text-center mt-4">
          Already have an account?{" "}
          <Link to="/login" className="underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;
