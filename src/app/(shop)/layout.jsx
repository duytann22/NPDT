"use client";

import { CartProvider } from "@/context/CartContext";
import Header from "@/components/shop/Header";

export default function ShopLayout({ children }) {

  return (

    <CartProvider>

      <Header />

      {children}

    </CartProvider>

  );

}