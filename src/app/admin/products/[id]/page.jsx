"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import {
  getProductById,
  updateProduct,
  deleteProduct,
  getProducts
} from "@/services/productService";

import { validateProduct } from "@/utils/validators";

export default function EditProduct() {

  const router = useRouter();
  const params = useParams();
  const id = params.id;

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});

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
    status: 1
  });

  // LOAD PRODUCT
  useEffect(() => {

    const fetchData = async () => {

      try {

        const product = await getProductById(id);
        setFormData(product);

        const list = await getProducts();
        setProducts(list.data);

      } catch (err) {

        console.log(err);

      }

    };

    if (id) fetchData();

  }, [id]);

  // CREATE ALIAS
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

    if (name === "product_name") {

      setFormData(prev => ({
        ...prev,
        product_name: value,
        alias: generateAlias(value)
      }));

      return;

    }

    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

  };

  // UPDATE
  const handleSubmit = async (e) => {

    e.preventDefault();

    const validateErrors = validateProduct(formData);
    setErrors(validateErrors);

    if (Object.keys(validateErrors).length > 0) return;

    const nameExist = products.find(
      p =>
        p.product_id !== Number(id) &&
        p.product_name?.toLowerCase() === formData.product_name.toLowerCase()
    );

    if (nameExist) {

      setErrors({ product_name: "Tên sản phẩm đã tồn tại" });
      return;

    }

    try {

      setLoading(true);

      // PAYLOAD giống code cũ
      const payload = {
        product_name: formData.product_name,
        alias: formData.alias,
        cat_id: formData.cat_id,
        brand_id: formData.brand_id,
        detail: formData.detail,
        price: formData.price,
        sale_price: formData.sale_price,
        image: formData.image,
        tag: formData.tag,
        summary: formData.summary,
        status: formData.status,
        trash: formData.trash,
        view: formData.view
      };

      await updateProduct(id, payload);

      setSuccess("Cập nhật sản phẩm thành công");

      setTimeout(() => {

        router.push("/admin/products");

      }, 1500);

    } catch (error) {

      console.log(error);
      setErrors({ message: "Cập nhật thất bại" });

    } finally {

      setLoading(false);

    }

  };

  // DELETE
  const handleDelete = async () => {

    if (formData.status === 1) {

      alert("Không thể xoá sản phẩm đang còn hàng");
      return;

    }

    if (!confirm("Bạn có chắc muốn xoá sản phẩm?")) return;

    try {

      await deleteProduct(id);

      alert("Đã chuyển vào thùng rác");

      router.push("/admin/products");

    } catch (err) {

      alert("Xoá thất bại");

    }

  };

  return (

    <div style={{
      maxWidth: "950px",
      margin: "auto",
      background: "#fff",
      padding: "30px",
      borderRadius: "10px",
      boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
    }}>

      <h2 style={{ marginBottom: "20px" }}>Chỉnh sửa sản phẩm</h2>

      {success && <p style={{ color: "green" }}>{success}</p>}
      {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}
    {success && <p style={{ color: "green" }}>{success}</p>}
      {errors.message && <p style={{ color: "red" }}>{errors.message}</p>}

      <form onSubmit={handleSubmit}>

        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px"
        }}>

          <div>
            <label>Tên sản phẩm</label>
            <input
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
            {errors.product_name && <p style={{ color: "red" }}>{errors.product_name}</p>}
          </div>

          <div>
            <label>Alias</label>
            <input
              value={formData.alias}
              readOnly
              style={{ width: "100%", padding: "8px", background: "#f5f5f5" }}
            />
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
            <input
              name="image"
              value={formData.image}
              onChange={handleChange}
              style={{ width: "100%", padding: "8px" }}
            />
          </div>

          <div>
            <label>Ngày ra mắt</label>
            <input
              type="datetime-local"
              name="launch_date"
              value={formData.launch_date || ""}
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
            <label>Trạng thái</label><br />
            <input
              type="checkbox"
              name="status"
              checked={formData.status === 1}
              onChange={handleChange}
            /> Hoạt động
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

        <div style={{ marginTop: "25px", display: "flex", gap: "10px" }}>

          <button
            type="submit"
            disabled={loading}
            style={{
              padding: "12px 25px",
              background: "#0070f3",
              color: "#fff",
              border: "none",
              borderRadius: "6px"
            }}
          >
            {loading ? "Đang cập nhật..." : "Cập nhật"}
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            style={{
              padding: "12px 25px",
              background: "#6c757d",
              color: "#fff",
              border: "none",
              borderRadius: "6px"
            }}
          >
            Quay lại
          </button>

          <button
            type="button"
            onClick={handleDelete}
            style={{
              padding: "12px 25px",
              background: "red",
              color: "#fff",
              border: "none",
              borderRadius: "6px"
            }}
          >
            Xoá
          </button>

        </div>

      </form>

    </div>

  );

}
