import Head from "next/head";
import Link from "next/link";
import Image from "next/image";
import { fetchAllProducts } from "@/lib/api";
import { useDispatch } from "react-redux";
import { addToCart } from "@/store/slices/cartSlice";
import { toggleWishlist } from "@/store/slices/wishlistSlice";
import { toast } from "react-toastify";
import { setLastToastMessage } from "@/lib/toastState";

export default function Home({ featuredProducts }) {
  const dispatch = useDispatch();

  const handleAddToCart = (product) => {
    dispatch(addToCart(product));
    const message = "Item added to cart!";
    setLastToastMessage(message);
    toast.success(message);
  };

  const handleToggleWishlist = (product) => {
    dispatch(toggleWishlist(product));
    const message = "Wishlist updated!";
    setLastToastMessage(message);
    toast.info(message);
  };

  return (
    <>
      <Head>
        <title>GPP Store | Home</title>
        <meta
          name="description"
          content="Explore featured products from our Next.js e-commerce catalog."
        />
      </Head>

      <section className="mb-8 rounded-lg bg-gradient-to-r from-sky-600 to-blue-700 p-8 text-white">
        <h1 className="text-3xl font-bold">Next.js E-commerce Product Catalog</h1>
        <p className="mt-2 max-w-2xl text-sky-100">
          Browse products, filter by category, search with debounce, and manage your
          cart and wishlist via Redux Toolkit.
        </p>
        <Link
          href="/products"
          className="mt-4 inline-block rounded-md bg-white px-4 py-2 font-semibold text-sky-700"
        >
          View Product Listing
        </Link>
      </section>

      <section>
        <h2 className="mb-4 text-2xl font-bold">Featured Products</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <article key={product.id} className="rounded-lg border border-slate-200 bg-white p-4">
              <div className="relative mb-3 h-44 w-full">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 100vw, 25vw"
                />
              </div>
              <h3 className="line-clamp-2 font-semibold">{product.title}</h3>
              <p className="mt-1 text-sm text-slate-600">${product.price.toFixed(2)}</p>
              <div className="mt-3 flex gap-2">
                <Link
                  href={`/products/${product.id}`}
                  className="rounded bg-sky-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  View
                </Link>
                <button
                  type="button"
                  onClick={() => handleAddToCart(product)}
                  className="rounded bg-emerald-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => handleToggleWishlist(product)}
                  className="rounded bg-amber-500 px-3 py-2 text-xs font-semibold text-white"
                >
                  Wishlist
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

export async function getServerSideProps() {
  try {
    const products = await fetchAllProducts();

    return {
      props: {
        featuredProducts: products.slice(0, 8),
      },
    };
  } catch (error) {
    return {
      props: {
        featuredProducts: [],
      },
    };
  }
}
