"use client";

import { useCart } from "@/context/CartContext";

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

export default function ProductDetail({ product }) {

  const { addToCart } = useCart();

  if (!product) return <p>Loading...</p>;

  const handleAddToCart = () => {

    const productData = {
      product_id: product.product_id,
      product_name: product.product_name,
      price: product.price,
      image: product.image
    };

    console.log("add cart:", productData);

    addToCart(productData);

    alert("Đã thêm vào giỏ hàng");

  };

  return (

    <div className="container">

      <h1>{product.product_name}</h1>

      <img
        src={IMG_URL + product.image}
        width="400"
      />

      <p>Giá: {product.price} VND</p>

      <button onClick={handleAddToCart}>
        Thêm vào giỏ hàng
      </button>

    </div>

  );
}