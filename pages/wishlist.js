import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { toggleWishlist } from "@/store/slices/wishlistSlice";

export default function WishlistPage() {
  const dispatch = useDispatch();
  const wishlistItems = useSelector((state) => state.wishlist.items);

  if (wishlistItems.length === 0) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6 text-center">
        <h1 className="text-2xl font-bold">Your wishlist is empty</h1>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Explore products
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="mb-4 text-2xl font-bold">Wishlist</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {wishlistItems.map((item) => (
          <article key={item.id} className="rounded border border-slate-200 p-4">
            <div className="relative mb-3 h-44 w-full">
              <Image src={item.image} alt={item.title} fill className="object-contain" />
            </div>
            <h2 className="line-clamp-2 font-semibold">{item.title}</h2>
            <p className="mt-2 text-sm font-semibold">${item.price.toFixed(2)}</p>
            <div className="mt-3 flex gap-2">
              <Link
                href={`/products/${item.id}`}
                className="rounded bg-sky-600 px-3 py-2 text-xs font-semibold text-white"
              >
                Open
              </Link>
              <button
                type="button"
                onClick={() => dispatch(toggleWishlist(item))}
                className="rounded bg-rose-600 px-3 py-2 text-xs font-semibold text-white"
              >
                Remove
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
