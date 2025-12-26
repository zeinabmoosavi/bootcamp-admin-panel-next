import { useMutation, useQueryClient } from "@tanstack/react-query";
import Image from "next/image";
import { toast } from "react-hot-toast";
import { deleteProduct } from "../../config/api";
import styles from "../../styles/DeleteModal.module.css";

function DeleteModal({ product, onClose }) {
  const queryClient = useQueryClient();
  const { mutate } = useMutation({
    mutationFn: () => deleteProduct(product.id),
    onSuccess: () => {
      toast.success("محصول با موفقیت حذف شد");
      queryClient.setQueriesData({ queryKey: ["products"] }, (oldData) => {
        if (!oldData || !oldData.data) return oldData;

        return {
          ...oldData,
          data: oldData.data.filter((item) => item.id !== product.id),
        };
      });

      onClose();
    },
    onError: (error) => {
      if (error.response?.status === 403) {
        toast.error("شما مجوز حذف این محصول را ندارید");
      } else if (error.response?.status === 404) {
        toast.error("محصول یافت نشد");
      } else {
        toast.error("خطایی در حذف محصول رخ داد");
      }
    },
  });

  return (
    <div className={styles.deleteOverlay}>
      <div className={styles.deleteModalCard}>
        <Image
          src="/image/Close.svg"
          className={styles.deleteIcon}
          alt="icon"
          height={80}
          width={80}
        />
        <p className={styles.deleteMessage}>آیا از حذف این محصول مطمئنید؟</p>

        <div className={styles.deleteButtons}>
          <button
            className={styles.confirmDeleteButton}
            onClick={() => mutate()}
          >
            حذف
          </button>
          <button className={styles.cancelButton} onClick={onClose}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteModal;
