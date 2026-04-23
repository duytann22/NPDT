"use client";

export default function CategoryMenu({ categories, params, setParams }) {

  return (

    <div>

      <h3>Danh mục</h3>

      {categories.map((cat) => (

        <button
          key={cat.cat_id}
          style={{
            display: "block",
            marginBottom: "10px",
            padding: "8px",
            width: "100%"
          }}

          onClick={() => {

            setParams((prev) => ({
              ...prev,
              category: cat.cat_name
            }));

          }}

        >
          {cat.cat_name}

        </button>

      ))}

    </div>

  );

}