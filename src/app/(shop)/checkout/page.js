"use client";

import { useState, useEffect } from "react";
import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orderService";
import { useAuth } from "@/context/AuthProvider";
import { useRouter } from "next/navigation";

const IMG_URL = process.env.NEXT_PUBLIC_IMG_URL;

export default function CheckoutPage(){

  const { cart, total, clearCart } = useCart();
  const { user } = useAuth();
  const router = useRouter();

  const [formData,setFormData] = useState({
    user_id:"",
    customer_name:"",
    address:"",
    phone:"",
    email:"",
    total:0,
    note:"",
    status:1
  });

  useEffect(()=>{

    if(user){

      setFormData((prev)=>({
        ...prev,
        user_id:user.user_id || "",
        customer_name:user.name || "",
        email:user.email || "",
        total: total || 0
      }));

    }

  },[user,total]);

  const handleChange = (e)=>{

    const {name,value} = e.target;

    setFormData((prev)=>({
      ...prev,
      [name]:value
    }));

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    const detail = cart.map(item => ({
      product_id: item.product_id,
      quantity: item.quantity,
      price: item.price
    }));

    const data = {
      order: formData,
      detail: detail
    };

    try {

      const res = await createOrder(data);

      alert("Đặt hàng thành công");

      clearCart(); // reset giỏ hàng

      router.push("/"); // quay về trang chủ

    } catch (err) {

      console.log(err);

      alert("Đặt hàng thất bại");

    }

  };

  return(

    <div style={{
      display:"grid",
      gridTemplateColumns:"1fr 400px",
      gap:40,
      padding:40
    }}>

      {/* FORM CHECKOUT */}

      <div>

        <h1>Thông tin giao hàng</h1>

        <form onSubmit={handleSubmit}>

          <input
            name="customer_name"
            placeholder="Tên khách hàng"
            value={formData.customer_name || ""}
            onChange={handleChange}
          />

          <br/>

          <input
            name="phone"
            placeholder="Số điện thoại"
            value={formData.phone || ""}
            onChange={handleChange}
          />

          <br/>

          <input
            name="email"
            placeholder="Email"
            value={formData.email || ""}
            onChange={handleChange}
          />

          <br/>

          <input
            name="address"
            placeholder="Địa chỉ"
            value={formData.address || ""}
            onChange={handleChange}
          />

          <br/>

          <textarea
            name="note"
            placeholder="Ghi chú"
            value={formData.note || ""}
            onChange={handleChange}
          />

          <br/>

          <button type="submit">
            Đặt hàng
          </button>

        </form>

      </div>

      {/* GIỎ HÀNG */}

      <div
        style={{
          border:"1px solid #ddd",
          padding:20,
          borderRadius:10
        }}
      >

        <h2>Đơn hàng của bạn</h2>

        {cart.map(item => (

          <div
            key={item.product_id}
            style={{
              display:"flex",
              gap:10,
              marginBottom:15
            }}
          >

            <img
              src={IMG_URL + item.image}
              width="60"
            />

            <div>

              <p>{item.product_name}</p>

              <p>{item.price} x {item.quantity}</p>

            </div>

          </div>

        ))}

        <hr/>

        <h3>Tổng tiền: {total} VND</h3>

      </div>

    </div>

  );

}