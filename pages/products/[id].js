import Head from "next/head";
import Image from "next/image";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { fetchProductById } from "@/lib/api";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { setLastToastMessage } from "@/lib/toastState";

export default function ProductDetailPage({ product, error }) {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  if (error || !product) {
    return (
      <section className="rounded-md bg-white p-6">
        <h1 className="text-xl font-bold">Product not found</h1>
      </section>
    );
  }

  const inWishlist = wishlistItems.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
    const message = "Item added to cart!";
    setLastToastMessage(message);
    toast.success(message);
  };

  const handleToggleWishlist = () => {
    dispatch(toggleWishlist(product));
    const message = inWishlist ? "Removed from wishlist!" : "Added to wishlist!";
    setLastToastMessage(message);
    toast.info(message);
  };

  return (
    <>
      <Head>
        <title>{`${product.title} | GPP Store`}</title>
        <meta
          name="description"
          content={product.description.slice(0, 160)}
        />
      </Head>

      <section className="grid grid-cols-1 gap-6 rounded-lg border border-slate-200 bg-white p-6 md:grid-cols-2">
        <div className="relative min-h-72 w-full">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-contain"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>

        <div>
          <h1 data-testid="product-title" className="text-2xl font-bold">
            {product.title}
          </h1>
          <p data-testid="product-price" className="mt-3 text-lg font-semibold text-sky-700">
            ${product.price.toFixed(2)}
          </p>
          <p
            data-testid="product-description"
            className="mt-3 text-sm leading-6 text-slate-700"
          >
            {product.description}
          </p>

          <div className="mt-5 flex flex-wrap gap-3">
            <button
              type="button"
              data-testid="add-to-cart-button"
              onClick={handleAddToCart}
              className="rounded bg-emerald-600 px-4 py-2 text-sm font-semibold text-white"
            >
              Add to cart
            </button>

            <button
              type="button"
              data-testid="add-to-wishlist-button"
              onClick={handleToggleWishlist}
              className="rounded bg-amber-500 px-4 py-2 text-sm font-semibold text-white"
            >
              {inWishlist ? "Remove from wishlist" : "Add to wishlist"}
            </button>
          </div>
        </div>
      </section>
    </>
  );
}

export async function getServerSideProps(context) {
  try {
    const { id } = context.params;
    const product = await fetchProductById(id);

    return {
      props: {
        product,
      },
    };
  } catch (error) {
    return {
      props: {
        product: null,
        error: true,
      },
    };
  }
}
