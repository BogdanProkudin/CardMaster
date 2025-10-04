import Image from "next/image";
import cn from "classnames";

import styles from "./bet.limits.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { CreateGameFormApi } from "@/shared/hook/choose-mode/use-create-room";

// eslint-disable-next-line import/no-relative-parent-imports
import { createGameShema } from "@/feautres/custom-mode-settings/model/shema";

type BetLimitsProps = {
  form: CreateGameFormApi;
};

export const BetLimits = ({ form }: BetLimitsProps) => {
  return (
    <div className={styles.betLimitsContainer}>
      <div className={styles.betLimitsLeft}>
        <Image
          className={styles.betLimitsIcon}
          width={60}
          height={60}
          alt="bet-limit-icon"
          src="/max-bet.png"
        />
        <span>Bet Limits</span>
      </div>
      <div className={styles.betLimitsRight}>
        <form.Field
          validators={{
            onSubmit: createGameShema.shape.minBet,
            onBlur: createGameShema.shape.minBet,
          }}
          name="minBet"
          children={(field) => {
            const value = field.state.value;
            const isError = field.state.meta.errors[0];

            const betLimitInputClass = cn(styles.betLimitsInput, {
              [styles.error]: isError,
            });

            return (
              <div className={styles.betLimitsInputContainer}>
                <input
                  id="minBet"
                  value={value > 0 ? value : ""}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                  type="number"
                  inputMode="numeric"
                  placeholder="Min Bet"
                  className={betLimitInputClass}
                />

                {isError && (
                  <span className={styles.errorMessage}>
                    {field.state.meta.errors[0]?.message}
                  </span>
                )}
              </div>
            );
          }}
        />
        <form.Field
          validators={{
            onSubmit: createGameShema.shape.maxBet,
            onBlur: createGameShema.shape.maxBet,
          }}
          name="maxBet"
          children={(field) => {
            const value = field.state.value;
            const isError = field.state.meta.errors[0];

            const betLimitInputClass = cn(styles.betLimitsInput, {
              [styles.error]: isError,
            });

            return (
              <div className={styles.betLimitsInputContainer}>
                <input
                  id="maxBet"
                  value={value > 0 ? value : ""}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                  type="number"
                  inputMode="numeric"
                  placeholder="Max Bet"
                  className={betLimitInputClass}
                />

                {isError && (
                  <span className={styles.errorMessage}>
                    {field.state.meta.errors[0]?.message}
                  </span>
                )}
              </div>
            );
          }}
        />
      </div>
    </div>
  );
};
