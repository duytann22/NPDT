"use client";

import { useEffect, useState } from "react";
import { getProducts } from "@/services/productService";
import { getCategories } from "@/services/categoryService";

import ProductList from "@/components/ProductList";
import CategoryMenu from "@/components/CategoryMenu";
import Pagination from "@/components/Pagination";

export default function ProductsPage() {

  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);

  const [params, setParams] = useState({
    page: 1,
    limit: 8,
    category: ""
  });

  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {

    async function fetchData() {
      try {

        setLoading(true);

        const productRes = await getProducts(params);
        const categoryRes = await getCategories();

        setProducts(productRes.data);
        setTotalPages(productRes.totalPages);

        setCategories(categoryRes.data);

      } catch (err) {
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

      <div className="grid grid-cols-4 gap-6">

        {/* LEFT FILTER */}
        <div>

          <h2 className="text-lg font-bold mb-4">
            Danh mục
          </h2>

          <CategoryMenu
            categories={categories}
            params={params}
            setParams={setParams}
          />

        </div>

        {/* RIGHT PRODUCT */}
        <div className="col-span-3">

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