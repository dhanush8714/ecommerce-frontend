import API from "../services/api";

export const fetchProducts = (filters = {}) => async (dispatch) => {
  try {
    dispatch({ type: "FETCH_PRODUCTS_REQUEST" });

    const params = new URLSearchParams();

    if (filters.category) {
      params.append("category", filters.category);
    }

    if (filters.search) {
      params.append("search", filters.search);
    }

    if (filters.minPrice) {
      params.append("minPrice", filters.minPrice);
    }

    if (filters.maxPrice) {
      params.append("maxPrice", filters.maxPrice);
    }

    const queryString = params.toString();
    const url = `/products${queryString ? `?${queryString}` : ""}`;

    const { data } = await API.get(url);

    // ✅ FIX: extract products array safely
    dispatch({
      type: "FETCH_PRODUCTS_SUCCESS",
      payload: Array.isArray(data.products) ? data.products : [],
    });

  } catch (error) {
    console.error("Fetch Products Error:", error);

    dispatch({
      type: "FETCH_PRODUCTS_FAIL",
      payload: error.response?.data?.message || error.message,
    });
  }
};