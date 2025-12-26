import Image from "next/image";

function ProductItem({ product, onDelete, onEdit, styles }) {
  const { id, name, price, quantity } = product;
  return (
    <>
      <span>{name}</span>
      <span>{quantity}</span>
      <span>{price}</span>
      <span>{id}</span>

      <div className={styles.actions}>
        <Image
          src="/image/edit.svg"
          alt="edit"
          onClick={() => onEdit(product)}
          className={styles.imageIcon}
          height={18}
          width={18}
        />
        <Image
          src="/image/trash.svg"
          alt="delete"
          onClick={() => onDelete(product)}
          className={styles.imageIcon}
          height={18}
          width={18}
        />
      </div>
    </>
  );
}

export default ProductItem;
