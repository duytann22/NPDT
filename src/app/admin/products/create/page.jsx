"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createProduct, getProducts } from "@/services/productService";
import { validateProduct } from "@/utils/validators";
import UploadSingleFile from "@/components/UploadSingleFile";

export default function CreateProduct() {
  const router = useRouter();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const [imageUrl, setImageUrl] = useState(""); // state để preview ảnh

  const [formData, setFormData] = useState({
    product_name: "",
    alias: "",
    cat_id: "",
    brand_id: "",
    detail: "",
    price: "",
    sale_price: "",
    image: "",
    summary: "",
    tag: "",
    launch_date: "",
    view: 50,
    trash: 0,
    status: 1,
  });

  // load danh sách sản phẩm để check trùng
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await getProducts();
        setProducts(res.data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchProducts();
  }, []);

  // tạo alias tự động
  const generateAlias = (name) => {
    return name
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/\s+/g, "-")
      .replace(/[^\w-]+/g, "");
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    let newValue = value;

    if (type === "checkbox") newValue = checked ? 1 : 0;
    if (type === "number") newValue = value === "" ? "" : Number(value);
    if (name === "cat_id" || name === "brand_id") newValue = Number(value);

    if (name === "product_name") {
      setFormData((prev) => ({
        ...prev,
        product_name: value,
        alias: generateAlias(value),
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: newValue,
    }));
  };

  // callback khi upload thành công
 const handleUploadSuccess = (fileName) => {
  setFormData((prev) => ({ ...prev, image: fileName }));
  setImageUrl(`${process.env.NEXT_PUBLIC_IMG_URL}${fileName}`);
};

  const handleSubmit = async (e) => {
    e.preventDefault();

    // kiểm tra upload ảnh
    if (!formData.image) {
      setErrors({ image: "Bạn chưa upload ảnh" });
      return;
    }

    const validateErrors = validateProduct(formData);
    setErrors(validateErrors);
    if (Object.keys(validateErrors).length > 0) return;

    // kiểm tra trùng tên
    const nameExist = products.find(
      (p) => p.product_name?.toLowerCase() === formData.product_name.toLowerCase()
    );
    if (nameExist) {
      setErrors({ product_name: "Tên sản phẩm đã tồn tại" });
      return;
    }

    // kiểm tra trùng alias
    const aliasExist = products.find((p) => p.alias === formData.alias);
    if (aliasExist) {
      setErrors({ alias: "Alias sản phẩm đã tồn tại" });
      return;
    }

    try {
      setLoading(true);
      await createProduct(formData);
      setSuccess("Tạo sản phẩm thành công");
      setTimeout(() => router.push("/admin/products"), 1500);
    } catch (error) {
      setErrors({ message: "Tạo sản phẩm thất bại" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: "950px",
        margin: "auto",
        background: "#fff",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ marginBottom: "20px" }}>Tạo sản phẩm</h2>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
      {errors.image && <p style={{ color: "red" }}>{errors.image}</p>}

      <form onSubmit={handleSubmit}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "20px",
          }}
        >
          <div>
            <label>Tên sản phẩm</label>
            <input
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
            {errors.product_name && (
              <p style={{ color: "red" }}>{errors.product_name}</p>
            )}
          </div>

          <div>
            <label>Alias</label>
            <input
              name="alias"
              value={formData.alias}
              readOnly
              style={{ width: "100%", padding: "8px", background: "#f5f5f5" }}
            />
            {errors.alias && <p style={{ color: "red" }}>{errors.alias}</p>}
          </div>

          <div>
            <label>Danh mục</label>
            <select
              name="cat_id"
              value={formData.cat_id}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            >
              <option value="">Chọn danh mục</option>
              <option value={1}>HOA CẮT CÀNH</option>
              <option value={2}>HOA TRỒNG CHẬU</option>
            </select>
          </div>

          <div>
            <label>Thương hiệu</label>
            <select
              name="brand_id"
              value={formData.brand_id}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            >
              <option value="">Chọn thương hiệu</option>
              <option value={1}>DALAT HASFRAM</option>
              <option value={2}>UNIFARM</option>
              <option value={3}>VIET FLOWER</option>
            </select>
          </div>

          <div>
            <label>Giá</label>
            <input
              type="number"
              name="price"
              value={formData.price}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Giá khuyến mãi</label>
            <input
              type="number"
              name="sale_price"
              value={formData.sale_price}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Ảnh sản phẩm</label>
            <UploadSingleFile onUploadSuccess={handleUploadSuccess} />
            {imageUrl && (
              <img
                src={imageUrl}
                alt="Ảnh sản phẩm"
                style={{
                  width: "100%",
                  height: "200px",
                  objectFit: "cover",
                  marginTop: "10px",
                  borderRadius: "6px",
                }}
              />
            )}
          </div>

          <div>
            <label>Ngày ra mắt</label>
            <input
              type="datetime-local"
              name="launch_date"
              value={formData.launch_date}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Tag</label>
            <input
              name="tag"
              value={formData.tag}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Lượt xem</label>
            <input
              type="number"
              name="view"
              value={formData.view}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Trạng thái</label>
            <br />
            <input
              type="checkbox"
              name="status"
              checked={formData.status === 1}
              onChange={handleChange}
            />{" "}
            Hoạt động
          </div>

          <div>
            <label>Thùng rác</label>
            <br />
            <input
              type="checkbox"
              name="trash"
              checked={formData.trash === 1}
              onChange={handleChange}
            />{" "}
            Đưa vào thùng rác
          </div>
        </div>

        <div style={{ marginTop: "20px" }}>
          <label>Mô tả ngắn</label>
          <textarea
            name="summary"
            value={formData.summary}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <div style={{ marginTop: "20px" }}>
          <label>Mô tả chi tiết</label>
          <textarea
            name="detail"
            rows="5"
            value={formData.detail}
            onChange={handleChange}
            style={{ width: "100%", padding: "8px" }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            marginTop: "20px",
            padding: "12px 25px",
            background: "#0070f3",
            color: "#fff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          {loading ? "Đang tạo..." : "Tạo sản phẩm"}
        </button>
      </form>
    </div>
  );
}