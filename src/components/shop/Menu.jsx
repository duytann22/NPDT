import { shopMenu } from "@/data/menu";

export default function Menu() {
  return (
    <nav>
      {shopMenu.map((item, index) => (
        <a key={index} href={item.href} style={{ margin: 10 }}>
          {item.label}
        </a>
      ))}
    </nav>
  );
}