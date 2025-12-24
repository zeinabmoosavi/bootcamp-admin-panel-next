function registerFormValidation({ username, password, repeatpassword }) {
  const errors = {};
  if (!username) {
    errors.username = "نام کاربری را وارد کنید";
  } else if (username.length < 4) {
    errors.username = "نام کاربری باید حداقل ۴ کاراکتر باشد";
  } else if (!/^[a-zA-Z0-9]+$/.test(username)) {
    errors.username = "نام کاربری به زبان انگلیسی و شامل حروف و اعداد باشد";
  }

  if (!password) {
    errors.password = "رمز عبور را وارد کنید";
  } else if (password.length < 8) {
    errors.password = "رمز عبور باید حداقل ۸ کاراکتر باشد";
  } else if (!/[A-Z]/.test(password)) {
    errors.password = "رمز عبور باید حداقل یک حرف بزرگ داشته باشد";
  } else if (!/[a-z]/.test(password)) {
    errors.password = "رمز عبور باید حداقل یک حرف کوچک داشته باشد";
  } else if (!/\d/.test(password)) {
    errors.password = "رمز عبور باید حداقل یک عدد داشته باشد";
  } else if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
    errors.password = "رمز عبور باید حداقل یک کاراکتر خاص داشته باشد";
  }

  if (!repeatpassword) {
    errors.repeatpassword = "تکرار رمز عبور را وارد کنید";
  } else if (password !== repeatpassword) {
    errors.repeatpassword = "رمز عبور و تکرار آن یکسان نیستند";
    if (!errors.password) {
      errors.password = "رمز عبور و تکرار آن یکسان نیستند";
    }
  }

  return errors;
}

export { registerFormValidation };
