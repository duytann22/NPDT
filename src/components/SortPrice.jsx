"use client";

export default function SortPrice({ setParams }) {

  const handleChange = (e) => {

    const value = e.target.value;

    if (!setParams) return;

    setParams((prev) => ({
      ...prev,
      sort: value,
      page: 1
    }));

  };

  return (

    <div style={{ marginTop: "20px" }}>

      <h3>Sắp xếp giá</h3>

      <select
        onChange={handleChange}
        style={{
          padding: "6px",
          border: "1px solid #ccc",
          width: "100%"
        }}
      >

        <option value="">-- Chọn --</option>

        <option value="asc">
          Giá tăng dần
        </option>

        <option value="desc">
          Giá giảm dần
        </option>

      </select>

    </div>

  );

}