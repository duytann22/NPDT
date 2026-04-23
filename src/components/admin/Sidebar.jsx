import Link from "next/link";

export default function Sidebar(){

return(

<div className="sidebar">

<h3>Admin</h3>

<Link href="/admin">Dashboard</Link>
<Link href="/admin/products">Products</Link>
<Link href="/admin/categories">Categories</Link>
<Link href="/admin/orders">Orders</Link>

</div>

)

}