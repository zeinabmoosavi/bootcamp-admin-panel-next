import { useState } from "react";
import Image from 'next/image';
import Link from "next/link";
import { loginFormValidation } from "../../validation/loginFormValidation";
import { useLogin } from "../../services/mutation";
import { INITIALFORM,INPUTS } from "../../constant/constant";
import styles from "../../styles/formValidation.module.css";

function LoginPage() {
  const [users, setUsers] = useState(INITIALFORM);
  const [error, setError] = useState({});
  const { login, message, clearMessage } = useLogin();

  const changeHandler = (event) => {
    const { name, value } = event.target;
    setUsers((user) => ({ ...user, [name]: value }));
    setError((prev) => {
      const newErrors = { ...prev };
      delete newErrors[name];
      return newErrors;
    });
    clearMessage();
  };
  const loginHandler = () => {
    const newErrors = loginFormValidation(users);
    if (Object.keys(newErrors).length > 0) {
      setError(newErrors);
      return;
    }
    login({ username: users.username, password: users.password });
    
  };
  return (
    <div className={styles.container}>
      <h1>بوتکمپ بوتو استارت</h1>
      <div className={styles.formContainer}>
        <div>
          <Image src="/image/Union.svg" height={75} width={75} alt="logo"/>
          <h2 className={styles.title}>فرم ورود</h2>
        </div>
        <div className={styles.inputs}>
          {INPUTS.map(
            (input) =>
              input.name !== "repeatpassword" && (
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
              )
          )}
        </div>
        <button onClick={loginHandler} className={styles.submitButton}>ورود</button>
        {message && <p className={styles.txtMessage}>{message}</p>}

        <p className={styles.txtP}>
          <Link href="/auth/register" className={styles.formLink}>ایجاد حساب کاربری</Link>{" "}
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
