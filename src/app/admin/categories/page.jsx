"use client";

import { useEffect, useState } from "react";
import {
  getCategories,
  deleteCategory
} from "@/services/categoryService";
import { useRouter } from "next/navigation";

export default function AdminCategoriesPage() {

  const [categories, setCategories] = useState([]);
  const router = useRouter();

  useEffect(() => {
    loadData();
  }, []);

const loadData = async () => {
  const res = await getCategories();

  let data = res.data || res;

  if (!Array.isArray(data)) {
    data = [data];
  }

  setCategories(data);
};

  const handleDelete = async (id) => {

    if (!confirm("Xóa danh mục này?")) return;

    await deleteCategory(id);

    loadData();
  };

  return (

    <div style={{ padding: 40 }}>

      <h1>Quản lý danh mục</h1>

      <button onClick={() => router.push("/admin/categories/create")}>
        + Thêm danh mục
      </button>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Tên</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>

          {categories.map(cat => (

            <tr key={cat.cat_id}>

              <td>{cat.cat_id}</td>
              <td>{cat.cat_name}</td>

              <td>

                <button
                  onClick={() =>
                    router.push(`/admin/categories/edit/${cat.cat_id}`)
                  }
                >
                  Sửa
                </button>

                <button
                  onClick={() =>
                    handleDelete(cat.cat_id)
                  }
                >
                  Xóa
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}