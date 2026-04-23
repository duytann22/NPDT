"use client";

import { useEffect, useState } from "react";
import { getProductById } from "@/services/productService";
import { useParams, useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

export default function ProductDetailPage(){

  const params = useParams();
  const { id } = params;

  
  const { addToCart } = useCart();

  const [product,setProduct] = useState(null);

  useEffect(()=>{

    async function loadProduct(){

      const data = await getProductById(id);
      setProduct(data);

    }

    loadProduct();

  },[id]);

  if(!product) return <p>Loading...</p>;

  const handleAddToCart = ()=>{

    const productData = {
      product_id: product.product_id,
      product_name: product.product_name,
      price: product.price,
      image: product.image
    };

    addToCart(productData);

    alert("Đã thêm vào giỏ hàng");

    

  };

  return(

    <div className="container">

      <h1>{product.product_name}</h1>

      <img
        src={IMG_URL + product.image}
        width="400"
      />

      <p>Giá: {product.price} VND</p>

      <button
        className="add-cart-btn"
        onClick={handleAddToCart}
      >
        Thêm vào giỏ hàng
      </button>

    </div>

  );

}