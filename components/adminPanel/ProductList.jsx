import styles from "../../styles/ProductList.module.css";
import ProductItem from "../adminPanel/ProductItem";
function ProductList({
  products,
  totalPages,
  setPageNumber,
  pageNumber,
  onEdit,
  onDelete,
}) {
  const pageNumbers = totalPages
    ? [...Array(totalPages).keys()].map((i) => i + 1)
    : [];
  return (
    <div>
      <div className={styles["list-contact"]}>
        <ul>
          <li className={`${styles["contact-item"]} ${styles["header-item"]}`}>
            <span>نام کالا</span>
            <span>موجودی</span>
            <span>قیمت</span>
            <span>شناسه کالا</span>
            <span></span>
          </li>

          {products?.length > 0 ? (
            products.map((product) => (
              <li key={product.id} className={styles["contact-item"]}>
                <ProductItem
                  product={product}
                  onEdit={onEdit}
                  onDelete={onDelete}
                  styles={styles}
                />
              </li>
            ))
          ) : (
            <li>محصولی یافت نشد</li>
          )}
        </ul>
      </div>

      <div className={styles.paginationContainer}>
        {pageNumbers.map((pagNum) => (
          <button
            key={pagNum}
            className={`${styles.paginationButton} ${
              pagNum === pageNumber ? styles.active : ""
            }`}
            onClick={() => setPageNumber(pagNum)}
          >
            {pagNum}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
