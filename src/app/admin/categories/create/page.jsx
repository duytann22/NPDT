"use client";

import { useState } from "react";
import { createCategory } from "@/services/categoryService";
import { useRouter } from "next/navigation";

export default function CreateCategory() {

  const [name, setName] = useState("");
  const router = useRouter();
const handleSubmit = async (e) => {
  e.preventDefault();

  const data = {
    cat_name: name,
    alias: name.toLowerCase().replace(/\s+/g, "-"),
    parent_id: 0,
    status: 1
  };

  console.log("Send:", data);

  await createCategory(data);

  alert("Thêm thành công");

    router.push("/admin/categories");
  };

  return (

    <div style={{ padding: 40 }}>

      <h1>Thêm danh mục</h1>

      <form onSubmit={handleSubmit}>

        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tên danh mục"
        />

        <button type="submit">Thêm</button>

      </form>

    </div>

  );

}