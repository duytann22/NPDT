"use client";

import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "@/services/productService";
import AdminTable from "@/components/admin/table/AdminTable";
import Pagination from "@/components/Pagination";
import { useRouter } from "next/navigation";

export default function AdminProductsPage() {

  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const [params, setParams] = useState({
    page: 1,
    limit: 10,
  });

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const columns = [
    { key: "product_id", label: "ID" },
    { key: "product_name", label: "Name" },
    { key: "price", label: "Price" },
    { key: "status", label: "Status" },
  ];

  useEffect(() => {

    const fetchProducts = async () => {

      try {

        setLoading(true);

        const data = await getProducts(params);

        setProducts(data.data || []);
        setTotalPages(data.totalPages || 1);

      } catch {

        setErrors({ message: "Không tải được sản phẩm" });

      } finally {

        setLoading(false);

      }

    };

    fetchProducts();

  }, [params]);

  const handleEdit = (product) => {
    router.push(`/admin/products/${product.product_id}`);
  };

  const handleDelete = async (product) => {

    const confirmDelete = window.confirm(
      `Bạn có chắc muốn xóa "${product.product_name}" không?`
    );

    if (!confirmDelete) return;

    try {

      setLoading(true);

      await deleteProduct(product.product_id);

      setProducts((prev) =>
        prev.filter((p) => p.product_id !== product.product_id)
      );

      setSuccess("Xóa sản phẩm thành công");

    } catch {

      setErrors({ message: "Xóa thất bại" });

    } finally {

      setLoading(false);

    }

  };

  return (

    <div>

      <h2>Admin Products</h2>

      {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
      {success && <p style={{ color: "green" }}>{success}</p>}

      <AdminTable
        columns={columns}
        data={products}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />

      <Pagination
        totalPages={totalPages}
        params={params}
        onChangeParams={setParams}
      />

    </div>

  );
}

