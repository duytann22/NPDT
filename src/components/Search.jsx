import { useState } from "react";

export default function Search({ setParams }) {

  const [searchKey, setSearchKey] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    setParams((prev) => ({
      ...prev,
      name: searchKey
    }));

  };

  return (

    <form onSubmit={handleSubmit}>

      <input
        type="search"
        placeholder="Tìm sản phẩm..."
        value={searchKey}
        onChange={(e)=>setSearchKey(e.target.value)}
      />

      <button type="submit">
        Search
      </button>

    </form>

  );

}