"use client";
const AdminHeader = () => {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        background: "#ddd",
      }}
    >
      <span>Xin chào, Nguyễn Phan Duy Tân</span>
      <button>Đăng xuất</button>
    </div>
  );
};

export default AdminHeader;