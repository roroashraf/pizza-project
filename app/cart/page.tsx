"use client";

import { useCart } from "../context/CartContext";
import CartItem from "../components/CartItem";
import Link from "next/link";

export default function CartPage() {
  const { cart, total } = useCart();

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 ? (
        <p>
          Cart is empty. {" "} 

          <Link href="/menu" className="text-blue-500">
            Go to menu
          </Link>
        </p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          <div className="mt-6 flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              Total: {total} EGP
            </h2>

            <Link href="/checkout" className="btn btn-primary">
              Checkout
            </Link>
          </div>
        </>
      )}
    </div>
  );
}