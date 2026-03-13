import Link from "next/link";
import { useSelector } from "react-redux";

export default function Layout({ children }) {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );
  const wishlistCount = useSelector((state) => state.wishlist.items.length);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4">
          <Link href="/" className="text-xl font-bold text-sky-700">
            GPP Store
          </Link>
          <nav className="flex items-center gap-4 text-sm font-semibold">
            <Link href="/products">Products</Link>
            <Link href="/wishlist">Wishlist ({wishlistCount})</Link>
            <Link href="/cart">Cart ({cartCount})</Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl px-4 py-6">{children}</main>
      <footer className="border-t border-slate-200 bg-white py-4 text-center text-sm text-slate-600">
        Built with Next.js, Redux Toolkit, and Tailwind CSS
      </footer>
    </div>
  );
}