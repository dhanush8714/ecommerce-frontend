const initialState = {
  token: localStorage.getItem("token"),
  loading: false,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case "AUTH_REQUEST":
      return {
        ...state,
        loading: true,
        error: null,
      };

    case "AUTH_SUCCESS":
      return {
        ...state,
        loading: false,
        token: action.payload.token,
        error: null,
      };

    case "AUTH_FAIL":
      return {
        ...state,
        loading: false,
        token: null,
        error: action.payload,
      };

    case "LOGOUT":
      return {
        ...state,
        token: null,
        loading: false,
        error: null,
      };

    default:
      return state;
  }
};

export default authReducer;
