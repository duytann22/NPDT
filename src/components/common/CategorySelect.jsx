"use client";

import { getCategories } from "@/services/categoryService";
import React, { useEffect, useState } from "react";
import Select from "./Select";

export default function CategorySelect({ name, value, onChange }) {

  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [errors, setErrors] = useState(null);

  useEffect(() => {

    const fetchData = async () => {

      try {

        setLoading(true);

        const data = await getCategories({ trash: 0 });

        setCategories(data);

      } catch (e) {

        setErrors(e);

      } finally {

        setLoading(false);

      }

    };

    fetchData();

  }, []);

  if (loading) return <p>Loading categories...</p>;

  if (errors) return <p>Lỗi tải category</p>;

  return (

    <Select
      options={categories}
      valueKey="cat_id"
      labelKey="cat_name"
      name={name}
      value={value}
      onChange={onChange}
    />

  );

}