import {
  loadCartFromStorage,
  saveCartToStorage,
} from "../utils/cartStorage";

const initialState = {
  items: loadCartFromStorage(),
};

const cartReducer = (state = initialState, action) => {
  let updatedItems;

  switch (action.type) {
    case "ADD_TO_CART": {
      const item = action.payload;
      const existItem = state.items.find(
        (x) => x.id === item.id
      );

      if (existItem) {
        updatedItems = state.items.map((x) =>
          x.id === item.id
            ? { ...x, quantity: x.quantity + 1 }
            : x
        );
      } else {
        updatedItems = [...state.items, { ...item, quantity: 1 }];
      }

      saveCartToStorage(updatedItems);
      return { ...state, items: updatedItems };
    }

    case "INCREASE_QTY":
      updatedItems = state.items.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
      saveCartToStorage(updatedItems);
      return { ...state, items: updatedItems };

    case "DECREASE_QTY":
      updatedItems = state.items
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0);
      saveCartToStorage(updatedItems);
      return { ...state, items: updatedItems };

    case "REMOVE_FROM_CART":
      updatedItems = state.items.filter(
        (item) => item.id !== action.payload
      );
      saveCartToStorage(updatedItems);
      return { ...state, items: updatedItems };

    case "CLEAR_CART":
      return {
        ...state,
        items: [],
      };

    default:
      return state;
  }
};

export default cartReducer;
