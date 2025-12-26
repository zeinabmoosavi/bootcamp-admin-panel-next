export const validateProduct = ({ name, quantity, price }) => {
  const errors = {};

  if (!name?.trim()) errors.name = "نام محصول الزامی است";

  if (!quantity?.toString().trim()) errors.quantity = "موجودی الزامی است";
  else if (isNaN(quantity) || Number(quantity) < 0)
    errors.quantity = "موجودی باید عدد مثبت یا صفر باشد";

  if (!price?.toString().trim()) errors.price = "قیمت الزامی است";
  else if (isNaN(price) || Number(price) <= 0)
    errors.price = "قیمت باید عدد مثبت باشد";

  return errors;
};