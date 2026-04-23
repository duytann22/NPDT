"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

export default function CartPage() {

  const {
    cart,
    total,
    increase,
    decrease,
    removeFromCart,
    clearCart
  } = useCart();

  const router = useRouter();

  const handleCheckout = () => {
    router.push("/checkout");
  };

  if (cart.length === 0) {
    return <h2>Giỏ hàng trống</h2>;
  }

  return (

    <div style={{ padding: 40 }}>

      <h1>Giỏ hàng</h1>

      {cart.map((item) => (

        <div
          key={item.product_id}
          style={{
            display: "flex",
            gap: 20,
            marginBottom: 20,
            borderBottom: "1px solid #ddd",
            paddingBottom: 10
          }}
        >

          <img
            src={IMG_URL + item.image}
            width="100"
          />

          <div>

            <h3>{item.product_name}</h3>

            <p>Giá: {item.price} VND</p>

            <div style={{ display: "flex", gap: 10 }}>

              <button
                onClick={() =>
                  decrease(item.product_id)
                }
              >
                -
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  increase(item.product_id)
                }
              >
                +
              </button>

            </div>

            <br />

            <button
              onClick={() =>
                removeFromCart(item.product_id)
              }
            >
              Xóa
            </button>

          </div>

        </div>

      ))}

      <h2>Tổng tiền: {total} VND</h2>

      <div style={{ marginTop: 20 }}>

        <button
          onClick={handleCheckout}
          style={{ marginRight: 10 }}
        >
          Thanh toán
        </button>

        <button onClick={clearCart}>
          Xóa toàn bộ giỏ hàng
        </button>

      </div>

    </div>

  );

}