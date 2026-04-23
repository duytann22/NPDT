"use client";

import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {

  const { removeFromCart } = useCart();

  return (

    <div className="flex justify-between border-b py-3">

      <span>{item.product_name}</span>

      <input
        type="number"
        value={item.quantity}
        min="1"
        className="border w-16 text-center"
        readOnly
      />

      <span>{item.price}</span>

      <button
        onClick={() => removeFromCart(item.product_id)}
        className="text-red-500"
      >
        Delete
      </button>

    </div>

  );

}