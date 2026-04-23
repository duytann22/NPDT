"use client";

import Link from "next/link";
import { shopMenu } from "@/data/menu";
import Userinfo from "@/components/shop/auth/Userinfo";
import { useCart } from "@/context/CartContext";
import Weather from "@/components/Weather";
export default function Header() {

  const { cartCount } = useCart();

  return (

    <header
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: 20,
        borderBottom: "1px solid #eee",
      }}
    >

      {/* Logo */}
      <div>
        <Link href="/">
          <strong style={{ fontSize: 20 }}>NPDTan</strong>
        </Link>
      </div>

      {/* Menu */}
      <nav style={{ display: "flex", gap: 20 }}>
        {shopMenu.map((item) => (
          <Link key={item.path} href={item.path}>
            {item.name}
          </Link>
        ))}
      </nav>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>

        {/* Cart */}
        <Link href="/cart" style={{ position: "relative", fontSize: 22 }}>
          🛒

          {cartCount > 0 && (
            <span
              style={{
                position: "absolute",
                top: -8,
                right: -12,
                background: "red",
                color: "white",
                borderRadius: "50%",
                padding: "2px 6px",
                fontSize: 12
              }}
            >
              {cartCount}
            </span>
          )}

        </Link>

        <Userinfo />
<Weather />
      </div>

    </header>

  );

}