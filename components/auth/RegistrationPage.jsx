import { useState } from "react";
import { useRouter } from 'next/router';
import Image from 'next/image';
import Link from "next/link";
import { INITIALFORM, INPUTS } from "../../constant/constant";
import { registerFormValidation } from "../../validation/registerFormValidation";
import { useRegister } from "../../services/mutation";
import styles from "../../styles/formValidation.module.css";


function RegistrationPage() {
  const [users, setUsers] = useState(INITIALFORM);
  const { register, isPending, message } = useRegister();
  const [error, setError] = useState({});
  const router = useRouter();

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setUsers((user) => ({ ...user, [name]: value }));
    setError((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
  };
  const submitHandler = () => {
    if (!isPending) {
      const newErrors = registerFormValidation(users);
      if (Object.keys(newErrors).length === 0) {
        const userData = { username: users.username, password: users.password };
        register(userData, {
          onSuccess: () => {
            setUsers(INITIALFORM);
            setError({});
            setTimeout(() => {
              router.push("/auth/login");
            }, 2000);
          },
        });
      } else setError(newErrors);
    }
  };
  return (
    <div className={styles.container}>
      <h1 >بوتکمپ بوتو استارت</h1>
      <div className={styles.formContainer}>
        <div >
          <Image src="/image/Union.svg" height={75} width={75} alt="logo"/>
          <h2 className={styles.title}>فرم ثبت نام</h2>
        </div>
        <div className={styles.inputs}>
          {INPUTS.map((input) => (
            <div key={input.name}>
              <input
                type={input.type}
                name={input.name}
                placeholder={input.placeholder}
                value={users[input.name]}
                onChange={changeHandler}
                className={styles.inputBox}
              ></input>
              {error[input.name] && <p className={styles.txtMessage}>{error[input.name]}</p>}
            </div>
          ))}
        </div>

        <button onClick={submitHandler} disabled={isPending} className={styles.submitButton}>
          {isPending ? "در حال ثبت نام" : "ثبت نام"}
        </button>
        {!!message && <p className={styles.txtMessage}>{message}</p>}
        <p className={styles.txtP}>
          <Link href="/auth/login" className={styles.formLink}>
            حساب کاربری دارید؟
          </Link>{" "}
        </p>
      </div>
    </div>
  );
}

export default RegistrationPage;
