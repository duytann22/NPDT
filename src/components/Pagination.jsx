export default function Pagination({
  totalPages = 1,
  params = {},
  onChangeParams,
}) {

  const currentPage = params.page || 1;

  const startPage = Math.max(1, currentPage - 2);
  const endPage = Math.min(totalPages, currentPage + 2);

  const handleClick = (page) => {

    if (page < 1 || page > totalPages) return;

    onChangeParams({
      ...params,
      page: page
    });

  };

  return (

    <div style={{ marginTop: 20 }}>

      <button
        onClick={() => handleClick(1)}
        disabled={currentPage === 1}
      >
        First
      </button>

      <button
        onClick={() => handleClick(currentPage - 1)}
        disabled={currentPage === 1}
      >
        Previous
      </button>

      {Array.from({ length: endPage - startPage + 1 }).map((_, index) => {

        const page = startPage + index;

        return (
          <button
            key={page}
            onClick={() => handleClick(page)}
            style={{
              margin: "0 5px",
              fontWeight: page === currentPage ? "bold" : "normal"
            }}
          >
            {page}
          </button>
        );

      })}

      <button
        onClick={() => handleClick(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Next
      </button>

      <button
        onClick={() => handleClick(totalPages)}
        disabled={currentPage === totalPages}
      >
        Last
      </button>

    </div>

  );
}