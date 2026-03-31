import API from "../services/api";

/* ===========================
   LOGIN
=========================== */
export const login = (email, password) => async (dispatch) => {
  try {
    dispatch({ type: "AUTH_REQUEST" });

    const res = await API.post("/auth/login", { email, password });

    // SAVE TOKEN
    localStorage.setItem("token", res.data.token);

    dispatch({
      type: "AUTH_SUCCESS",
      payload: {
        token: res.data.token,
      },
    });
  } catch (error) {
    dispatch({
      type: "AUTH_FAIL",
      payload: error.response?.data?.message || "Login failed",
    });
  }
};

/* ===========================
   LOGOUT
=========================== */
export const logout = () => (dispatch) => {
  // REMOVE AUTH
  localStorage.removeItem("token");

  // REMOVE CART DATA
  localStorage.removeItem("cartItems");

  // RESET REDUX STATE
  dispatch({ type: "LOGOUT" });
  dispatch({ type: "CLEAR_CART" });
};
