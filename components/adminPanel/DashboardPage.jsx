import Image from "next/image";
import { useState } from "react";
import { useProducts } from "../../services/mutation";
import styles from "../../styles/DashboardPage.module.css";
import DeleteModal from "../adminPanel/DeleteModal";
import Header from "../adminPanel/Header";
import ProductList from "../adminPanel/ProductList";
import ProductModal from "../adminPanel/ProductModal";

function DashboardPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const [querySearch, setQuerySearch] = useState();
  const { data, isLoading } = useProducts(pageNumber, querySearch);

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const openAddModal = () => {
    setSelectedProduct(null);
    setModalOpen(true);
  };

  const openEditModal = (product) => {
    setSelectedProduct(product);
    setModalOpen(true);
  };

  const openDeleteModal = (product) => {
    setSelectedProduct(product);
    setDeleteModalOpen(true);
  };

  return (
    <div className={styles.dashboardContainer}>
      <Header setQuerySearch={setQuerySearch} styles={styles} />
      <div className={styles.section}>
        <h1 className={styles.title}>
          <Image
            src="/image/setting-3.svg"
            height={30}
            width={30}
            alt="icon-setting"
          />
          مدیریت محصولات
        </h1>
        <button onClick={openAddModal} className={styles.addProducts}>
          افزودن محصول
        </button>
      </div>
      {isLoading ? (
        <p>در حال بارگذاری...</p>
      ) : (
        <ProductList
          products={data?.data || []}
          totalPages={data?.totalPages || 1}
          pageNumber={pageNumber}
          setPageNumber={setPageNumber}
          onEdit={openEditModal}
          onDelete={openDeleteModal}
        />
      )}

      {modalOpen && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setModalOpen(false)}
        />
      )}

      {deleteModalOpen && (
        <DeleteModal
          product={selectedProduct}
          onClose={() => setDeleteModalOpen(false)}
        />
      )}
    </div>
  );
}

export default DashboardPage;
