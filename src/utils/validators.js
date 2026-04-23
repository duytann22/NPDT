// VALIDATE REGISTER
export const validateRegister = (data) => {
  const errors = {};

  if (!data.username) {
    errors.username = "Username không được để trống";
  }

  if (!data.email) {
    errors.email = "Email không được để trống";
  }

  if (!data.pass) {
    errors.pass = "Password không được để trống";
  }

  return errors;
};


// VALIDATE LOGIN
export const validateLogin = ({ username, pass }) => {
  const errors = {};

  if (!username) {
    errors.username = "Vui lòng nhập username";
  }

  if (!pass) {
    errors.pass = "Vui lòng nhập mật khẩu";
  }

  return errors;
};
// create products
export const validateProduct = (data) => {

  const errors = {};

  if (!data.product_name) {
    errors.product_name = "Vui lòng nhập tên sản phẩm";
  }

  if (!data.alias) {
    errors.alias = "Alias không được để trống";
  }

  if (!data.cat_id) {
    errors.cat_id = "Vui lòng chọn danh mục";
  }

  if (!data.brand_id) {
    errors.brand_id = "Vui lòng chọn thương hiệu";
  }

  if (!data.price || data.price <= 0) {
    errors.price = "Giá phải lớn hơn 0";
  }

  return errors;

};