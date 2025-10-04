import styles from "./bet.module.scss";

type BetProps = {
  bet: number | null;
};

export const Bet = ({ bet }: BetProps) => {
  return (
    <div className={styles.userBetContainer}>
      <span className={styles.betText}>
        Bet: {""} ${bet}
      </span>
    </div>
  );
};
