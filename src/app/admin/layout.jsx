import AdminHeader from "@/components/admin/AdminHeader";
import Sidebar from "@/components/admin/Sidebar";
import Footer from "@/components/admin/Footer";
import "@/styles/admin.css";

export default function AdminLayout({ children }) {
  return (
    <div className="admin-container">

      <AdminHeader />

      <div className="admin-body">

        <Sidebar />

        <main className="admin-content">
          {children}
        </main>

      </div>

      

    </div>
  );
}