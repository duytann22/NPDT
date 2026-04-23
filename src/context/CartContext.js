"use client";

import { createContext, useContext, useState, useEffect } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {

  const [cart, setCart] = useState([]);

  // load cart từ localStorage
  useEffect(() => {

    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

  }, []);

  // lưu cart mỗi khi thay đổi
  useEffect(() => {

    localStorage.setItem("cart", JSON.stringify(cart));

  }, [cart]);

  // thêm vào giỏ hàng
  const addToCart = (product) => {

    setCart((prev) => {

      const exist = prev.find(
        (item) => item.product_id === product.product_id
      );

      if (exist) {

        return prev.map((item) =>
          item.product_id === product.product_id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      }

      return [...prev, { ...product, quantity: 1 }];

    });

  };

  // xoá sản phẩm
  const removeFromCart = (product_id) => {

    setCart((prev) =>
      prev.filter((item) => item.product_id !== product_id)
    );

  };

  // tăng số lượng
  const increase = (product_id) => {

    setCart((prev) =>
      prev.map((item) =>
        item.product_id === product_id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );

  };

  // giảm số lượng
  const decrease = (product_id) => {

    setCart((prev) =>
      prev.map((item) =>
        item.product_id === product_id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0)
    );

  };

  // xoá toàn bộ giỏ hàng
  const clearCart = () => {

    setCart([]);

  };

  // tổng tiền
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  // tổng số lượng
  const cartCount = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (

    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        increase,
        decrease,
        clearCart,
        total,
        cartCount
      }}
    >

      {children}

    </CartContext.Provider>

  );

};

export const useCart = () => useContext(CartContext);