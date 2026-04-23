import ProductCard from "./ProductCard";
import "./globals.css";
export default function ProductList({ title = "Danh sách sản phẩm", products = [] }) {

  return (

    <div className="product-section">

      <h2 className="product-title">
        {title}
      </h2>

      <div className="product-grid">

        {products.length > 0 ? (

          products.map((item) => (

            <ProductCard
              key={item.product_id}
              product={item}
            />

          ))

        ) : (

          <p>Không có sản phẩm</p>

        )}

      </div>

    </div>

  );

}