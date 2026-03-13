import "@/styles/globals.css";
import { Provider } from "react-redux";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useEffect } from "react";
import { store } from "@/store";
import Layout from "@/components/layout/Layout";

export default function App({ Component, pageProps }) {
  useEffect(() => {
    if (process.env.NODE_ENV !== "development") {
      return;
    }

    window.getCartState = () => store.getState().cart.items;
    window.getWishlistState = () => store.getState().wishlist.items;
    window.getLastToastMessage = () => window.__LAST_TOAST_MESSAGE__ || "";
  }, []);

  return (
    <Provider store={store}>
      <Layout>
        <Component {...pageProps} />
        <ToastContainer position="bottom-right" />
      </Layout>
    </Provider>
  );
}
