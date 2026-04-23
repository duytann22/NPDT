"use client";

import { useEffect, useState } from "react";
import {
  getOrders,
  deleteOrder,
  updateOrder
} from "@/services/orderService";

export default function AdminOrdersPage() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
  const res = await getOrders();

  console.log("API orders:", res); // debug

  setOrders(res.data); // ✅ lấy đúng mảng
};

  const handleDelete = async (id) => {
    if (!confirm("Xóa đơn này?")) return;

    await deleteOrder(id);
    loadOrders();
  };

  const handleUpdateStatus = async (id, status) => {
    await updateOrder(id, { status });
    loadOrders();
  };

  return (

    <div style={{ padding: 40 }}>

      <h1>Quản lý đơn hàng</h1>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Khách hàng</th>
            <th>Tổng tiền</th>
            <th>Trạng thái</th>
            <th>Hành động</th>
          </tr>
        </thead>

        <tbody>

          {orders.map(order => (

            <tr key={order.order_id}>

              <td>{order.order_id}</td>

              <td>{order.customer_name}</td>

              <td>{order.total}</td>

              <td>
                {order.status === 1 ? "Chờ xử lý" : "Đã xử lý"}
              </td>

              <td>

                <button
                  onClick={() =>
                    handleUpdateStatus(order.order_id, 2)
                  }
                >
                  Duyệt
                </button>

                <button
                  onClick={() =>
                    handleDelete(order.order_id)
                  }
                >
                  Xóa
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  );

}