"use client";

import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import Link from "next/link";

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

export default function ProductCard({ product }) {

  const { addToCart } = useCart();
  

  const handleAddToCart = (e) => {

    // tránh click button bị trigger Link
    e.stopPropagation();

    const productData = {
      product_id: product.product_id,
      product_name: product.product_name,
      price: product.price,
      image: product.image
    };

    addToCart(productData);

    alert("Đã thêm vào giỏ hàng");

    
  };

  return (

    <div className="product-card">

      <Link href={`/products/${product.product_id}`}>

        <img
          src={IMG_URL + product.image}
          alt={product.product_name}
          width="200"
        />

        <h3>{product.product_name}</h3>

      </Link>

      <p>{product.price} VND</p>

      <button onClick={handleAddToCart}>
        Thêm vào giỏ hàng
      </button>

    </div>

  );
}