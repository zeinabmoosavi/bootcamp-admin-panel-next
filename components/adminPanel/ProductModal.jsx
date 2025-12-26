import { useState } from "react";
import { validateProduct } from "../../validation/productModalValidation";
import { useProductMutation } from "../../services/mutation";
import styles from "../../styles/ProductModal.module.css"; 

function ProductModal({ product, onClose }) {
  const isEditMode = !!product;

  const [formData, setFormData] = useState({
    name: product?.name || "",
    quantity: product?.quantity || "",
    price: product?.price || "",
  });
  const [errors, setErrors] = useState({});

  const { mutate, isPending } = useProductMutation();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validateProduct(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const payload = {
      name: formData.name.trim(),
      quantity: Number(formData.quantity),
      price: Number(formData.price),
    };

    mutate(
      { id: isEditMode ? product.id : null, data: payload },
      { onSuccess: () => onClose() }
    );
  };

  return (
    <div className={styles.modalContainer}>
      <div className={styles.modalCard}>
        <h2 className={styles.modalTitle}>
          {isEditMode ? "ویرایش محصول" : "افزودن محصول جدید"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div className={styles.formGroup}>
            <label>نام محصول</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className={styles.error}>{errors.name}</p>}
          </div>

          <div className={styles.formGroup}>
            <label>موجودی</label>
            <input
              type="number"
              name="quantity"
              min="0"
              value={formData.quantity}
              onChange={handleChange}
            />
            {errors.quantity && (
              <p className={styles.error}>{errors.quantity}</p>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>قیمت (تومان)</label>
            <input
              type="number"
              name="price"
              min="1"
              value={formData.price}
              onChange={handleChange}
            />
            {errors.price && <p className={styles.error}>{errors.price}</p>}
          </div>

          <div className={styles.modalActions}>
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className={styles.modalButton + " " + styles.cancelButton}
            >
              انصراف
            </button>
            <button
              type="submit"
              disabled={isPending}
              className={styles.modalButton + " " + styles.submitButton}
            >
              {isPending
                ? "در حال ارسال..."
                : isEditMode
                ? "ویرایش محصول"
                : "افزودن محصول"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductModal;
