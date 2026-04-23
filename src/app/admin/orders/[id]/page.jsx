"use client";

import { useEffect, useState } from "react";
import { getOrderById } from "@/services/orderService";
import { useParams } from "next/navigation";

export default function OrderDetail() {

  const { id } = useParams();

  const [order, setOrder] = useState(null);

  useEffect(() => {

    async function load() {
      const data = await getOrderById(id);
      setOrder(data);
    }

    load();

  }, [id]);

  if (!order) return <p>Loading...</p>;

  return (

    <div style={{ padding: 40 }}>

      <h1>Chi tiết đơn hàng #{order.order_id}</h1>

      <p>Khách: {order.customer_name}</p>
      <p>SĐT: {order.phone}</p>
      <p>Địa chỉ: {order.address}</p>

      <h2>Sản phẩm</h2>

      {order.detail.map(item => (

        <div key={item.product_id}>

          <p>{item.product_name}</p>
          <p>{item.price} x {item.quantity}</p>

        </div>

      ))}

    </div>

  );

}