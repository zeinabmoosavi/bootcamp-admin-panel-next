function loginFormValidation({ username, password }) {
  const errors = {};

  if (!username) {
    errors.username = "نام کاربری را وارد کنید";
  }

  if (!password) {
    errors.password = "رمز عبور را وارد کنید";
  }

  return errors;
}
export { loginFormValidation };
