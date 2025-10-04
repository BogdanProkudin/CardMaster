import cn from "classnames";

import styles from "./seat-view.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { Seat } from "../../model/types";
// eslint-disable-next-line import/no-relative-parent-imports
import { Bet } from "../bet/";

type SeatViewProps = {
  seat: Seat;
  x: string;
  y: string;
};

export const SeatView = ({ x, y, seat }: SeatViewProps) => {
  const { userNamePosition, bet, user } = seat;

  const userNameClass = cn(styles.userName, {
    [styles.top]: userNamePosition === "top",
    [styles.bottom]: userNamePosition === "bottom",
    [styles.bet]: bet,
  });

  if (!seat.user) {
    return (
      <div style={{ left: x, top: y }} className={styles.seatContainer}>
        <div className={userNameClass}>
          <span>Empty</span>
        </div>
      </div>
    );
  }

  return (
    <div style={{ left: x, top: y }} className={styles.seatContainer}>
      {bet !== 0 && <Bet bet={bet} />}
      <div className={userNameClass}>
        <span>{user ? user.name : "Empty"}</span>
      </div>
    </div>
  );
};
