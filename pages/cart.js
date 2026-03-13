import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateCartItemQuantity } from "@/store/slices/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const [quantityDrafts, setQuantityDrafts] = useState({});

  const totalPrice = useMemo(
    () =>
      cartItems.reduce((sum, item) => {
        return sum + item.price * item.quantity;
      }, 0),
    [cartItems]
  );

  const handleQuantityChange = (id, value) => {
    setQuantityDrafts((prev) => ({ ...prev, [id]: value }));
  };

  const handleUpdateQuantity = (id) => {
    const value = quantityDrafts[id];
    dispatch(updateCartItemQuantity({ id, quantity: Number(value) }));
  };

  if (cartItems.length === 0) {
    return (
      <section className="rounded-lg border border-slate-200 bg-white p-6 text-center">
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Link
          href="/products"
          className="mt-4 inline-block rounded bg-sky-600 px-4 py-2 text-sm font-semibold text-white"
        >
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6">
      <h1 className="mb-4 text-2xl font-bold">Shopping Cart</h1>
      <div className="space-y-4">
        {cartItems.map((item) => (
          <article key={item.id} className="grid grid-cols-1 gap-4 rounded border border-slate-200 p-4 md:grid-cols-[80px_1fr]">
            <div className="relative h-20 w-20">
              <Image src={item.image} alt={item.title} fill className="object-contain" />
            </div>
            <div>
              <h2 className="font-semibold">{item.title}</h2>
              <p className="text-sm text-slate-600">${item.price.toFixed(2)}</p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <input
                  data-testid={`cart-item-quantity-input-${item.id}`}
                  type="number"
                  min="1"
                  value={quantityDrafts[item.id] ?? item.quantity}
                  onChange={(event) => handleQuantityChange(item.id, event.target.value)}
                  className="w-24 rounded border border-slate-300 px-2 py-1"
                />
                <button
                  type="button"
                  data-testid={`cart-item-quantity-update-${item.id}`}
                  onClick={() => handleUpdateQuantity(item.id)}
                  className="rounded bg-sky-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  Update
                </button>
                <button
                  type="button"
                  data-testid={`cart-item-remove-button-${item.id}`}
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="rounded bg-rose-600 px-3 py-2 text-xs font-semibold text-white"
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 rounded bg-slate-100 p-4">
        <p className="text-lg font-bold">Total: ${totalPrice.toFixed(2)}</p>
      </div>
    </section>
  );
}
