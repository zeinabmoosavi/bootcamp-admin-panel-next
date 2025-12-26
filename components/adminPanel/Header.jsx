import Image from "next/image";
import { useContext } from "react";
import { AuthContext } from "../../providers/AuthProvider";

function Header({ setQuerySearch, styles }) {
  const searchHandler = (e) => {
    const query = e.target.value;
    setQuerySearch(query);
  };
  const { currentUser } = useContext(AuthContext);
  return (
    <div className={styles.headerContainer}>
      <div className={styles.searchBox}>
        <Image
          src="/image/search-normal.svg"
          alt="icon"
          height={18}
          width={18}
          className={styles.imageIcon}
        />
        <input
          type="text"
          placeholder="جستجو کالا"
          onChange={searchHandler}
          className={styles.searchInput}
        />
      </div>
      <div>
        <span>{currentUser?.username || "کاربر"}</span>
      </div>
    </div>
  );
}

export default Header;
