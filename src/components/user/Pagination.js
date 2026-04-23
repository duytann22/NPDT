export default function Pagination({ totalPages, params, setParams }) {

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <div style={{ marginTop: "20px" }}>

      {pages.map((p) => (

        <button
          key={p}
          style={{ margin: "5px" }}
          onClick={() => {

            setParams((prev) => ({
              ...prev,
              page: p
            }));

          }}
        >

          {p}

        </button>

      ))}

    </div>
  );
}