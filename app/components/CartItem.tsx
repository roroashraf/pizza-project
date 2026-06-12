"use client";

import { useCart } from "../context/CartContext";

export default function CartItem({ item }: any) {
  const { removeFromCart, updateQty } = useCart();

  return (
    <div className="flex justify-between items-center border-b py-3">
      <div className="flex items-center gap-3">
        <img
          src={item.image}
          className="w-16 h-16 object-cover rounded"
        />

        <div>
          <h2 className="font-semibold">{item.name}</h2>
          <p className="text-sm">{item.price} EGP</p>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          value={item.quantity}
          min={1}
          onChange={(e) =>
            updateQty(item.id, Number(e.target.value))
          }
          className="w-14 border text-center"
        />

        <button
          onClick={() => removeFromCart(item.id)}
          className="text-red-500"
        >
          ✕
        </button>
      </div>
    </div>
  );
}