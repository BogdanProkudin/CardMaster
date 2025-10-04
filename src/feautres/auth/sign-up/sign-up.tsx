import styles from "./sign-up.module.scss";

import { SignUpForm } from "./components/form";

export const SignUp = () => {
  return (
    <div className={styles.pageContainer}>
      <div className={styles.left}>
        <div className={styles.textContainer}>
          <h1 className={styles.title}>Join the game</h1>
          <p className={styles.subTitle}>
            Create your account and take your first seat at the table.
          </p>
        </div>
        <SignUpForm />
      </div>
      <div className={styles.right}>
        <div className={styles.backgroundImage} />
      </div>
    </div>
  );
};
