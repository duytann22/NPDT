"use client";

import { useEffect, useState } from "react";
import {
  getCategoryById,
  updateCategory
} from "@/services/categoryService";
import { useParams, useRouter } from "next/navigation";

export default function EditCategory() {

  const { id } = useParams();
  const router = useRouter();

  const [name, setName] = useState("");

  useEffect(() => {

    async function load() {
      const res = await getCategoryById(id);
      setName(res.data.cat_name);
    }

    load();

  }, [id]);

  const handleSubmit = async (e) => {

    e.preventDefault();

    await updateCategory(id, { cat_name: name });

    alert("Cập nhật thành công");

    router.push("/admin/categories");
  };

  return (

    <div style={{ padding: 40 }}>

      <h1>Sửa danh mục</h1>

      <form onSubmit={handleSubmit}>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button type="submit">Cập nhật</button>

      </form>

    </div>

  );

}