const AdminButton = ({ type, onClick }) => {
  const styles = {
    edit: { background: "orange", color: "#fff" },
    delete: { background: "red", color: "#fff" },
  };

  const labels = {
    edit: "Sửa",
    delete: "Xóa",
  };

  return (
    <button style={styles[type]} onClick={onClick}>
      {labels[type]}
    </button>
  );
};

export default AdminButton;