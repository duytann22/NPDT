"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import ProductList from "@/components/user/ProductList";
import Header from "@/components/shop/Header";

export default function HomePage() {

  const [newProducts, setNewProducts] = useState([]);
  const [hotProducts, setHotProducts] = useState([]);

  useEffect(() => {

    async function loadData() {

      try {

        const newData = await getProducts({ limit: 8 });
        setNewProducts(newData.data || []);

        const hotData = await getProducts({ tag: "hot" });
        setHotProducts(hotData.data || []);

      } catch (error) {
        console.log(error);
      }

    }

    loadData();

  }, []);

  return (

    <div>

      {/* Header */}
      <Header />

      <div className="container">

        {/* Banner */}
        <div className="banner">
          <img src="/banner.jpg" alt="banner"/>
        </div>

        {/* Product list */}
        <ProductList
          title="Sản phẩm mới"
          products={newProducts}
        />

        <ProductList
          title="Sản phẩm hot"
          products={hotProducts}
        />

      </div>

    </div>

  );

}