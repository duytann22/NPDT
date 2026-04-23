"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";

import SortPrice from "@/components/SortPrice";
import ProductList from "@/components/user/ProductList";
import CategoryMenu from "@/components/user/CategoryMenu";
import Pagination from "@/components/user/Pagination";
import Search from "@/components/Search";
import ResetFilter from "@/components/ResetFilter";

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);
  const [totalPages, setTotalPages] = useState(1);

  const [params, setParams] = useState({
    page: 1,
    limit: 8,
    category: "",
    name: "",
    min_price: "",
    max_price: "",
    sort: "", // thêm sort vào params
  });

  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true);

        // gọi API
        const productRes = await getProducts(params);
        const categoryRes = await getCategories();

        let productData = productRes.data || [];

        // ===== Sắp xếp frontend =====
        if (params.sort === "asc") {
          productData.sort((a, b) => Number(a.price) - Number(b.price));
        } else if (params.sort === "desc") {
          productData.sort((a, b) => Number(b.price) - Number(a.price));
        }
        // ===========================

        setProducts(productData);
        setTotalPages(productRes.totalPages || 1);
        setCategories(categoryRes || []);
      } catch (err) {
        console.error(err);
        setErrors("Lỗi load dữ liệu");
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, [params]);

  if (loading) return <p>Loading...</p>;
  if (errors) return <p>{errors}</p>;

  return (
    <div className="container mx-auto p-5">

      {/* SEARCH + RESET */}
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <Search setParams={setParams} />
        <ResetFilter setParams={setParams} />
      </div>

      <div style={{
        display: "grid",
        gridTemplateColumns: "250px 1fr",
        gap: "20px"
      }}>

        {/* LEFT FILTER */}
        <div>
          <CategoryMenu
            categories={categories}
            params={params}
            setParams={setParams}
          />

          <SortPrice setParams={setParams} />
        </div>

        {/* RIGHT PRODUCT LIST */}
        <div>
          <ProductList products={products} />

          <Pagination
            totalPages={totalPages}
            params={params}
            setParams={setParams}
          />
        </div>

      </div>
    </div>
  );
}