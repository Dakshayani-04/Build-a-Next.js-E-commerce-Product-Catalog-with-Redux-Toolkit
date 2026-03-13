import { configureStore } from "@reduxjs/toolkit";
import cartReducer, { setCartFromStorage } from "@/store/slices/cartSlice";
import wishlistReducer, {
  setWishlistFromStorage,
} from "@/store/slices/wishlistSlice";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
  },
});

if (typeof window !== "undefined") {
  try {
    const persistedCart = localStorage.getItem("cart");
    const persistedWishlist = localStorage.getItem("wishlist");

    if (persistedCart) {
      store.dispatch(setCartFromStorage(JSON.parse(persistedCart)));
    }

    if (persistedWishlist) {
      store.dispatch(setWishlistFromStorage(JSON.parse(persistedWishlist)));
    }
  } catch (error) {
    console.error("Failed to read persisted store", error);
  }

  store.subscribe(() => {
    const state = store.getState();

    localStorage.setItem("cart", JSON.stringify(state.cart.items));
    localStorage.setItem("wishlist", JSON.stringify(state.wishlist.items));
  });
}