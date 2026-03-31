import { createStore, combineReducers, applyMiddleware } from "redux";
import { thunk } from "redux-thunk";   
import authReducer from "./authReducer";
import cartReducer from "./cartReducer";
import productReducer from "./productReducer";

const rootReducer = combineReducers({
  auth: authReducer,
  cart: cartReducer,
  products: productReducer,
});

const store = createStore(
  rootReducer,
  applyMiddleware(thunk)
);

export default store;
