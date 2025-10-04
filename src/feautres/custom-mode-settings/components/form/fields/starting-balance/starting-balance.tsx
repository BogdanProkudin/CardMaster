import Image from "next/image";
import cn from "classnames";

import styles from "./starting-balance.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { CreateGameFormApi } from "@/shared/hook/choose-mode/use-create-room";

// eslint-disable-next-line import/no-relative-parent-imports
import { createGameShema } from "@/feautres/custom-mode-settings/model/shema";

type StartingBalanceProps = {
  form: CreateGameFormApi;
};

export const StartingBalance = ({ form }: StartingBalanceProps) => {
  return (
    <div className={styles.startingBalanceContainer}>
      <div className={styles.startingBalanceLeft}>
        <Image
          className={styles.startingBalanceIcon}
          width={60}
          height={60}
          alt="starting-balance-icon"
          src="/starting-balance-icon.png"
        />
        <span>Starting Balance</span>
      </div>
      <div className={styles.startingBalanceRight}>
        <form.Field
          validators={{
            onSubmit: createGameShema.shape.startingBalance,
            onBlur: createGameShema.shape.startingBalance,
          }}
          name="startingBalance"
          children={(field) => {
            const value = field.state.value;
            const isError = field.state.meta.errors[0];

            const startingBalacneInputClass = cn(styles.startingBalanceInput, {
              [styles.error]: isError,
            });

            return (
              <div className={styles.startingBalanceInputContainer}>
                <input
                  id="startingBalance"
                  value={value > 0 ? value : ""}
                  onBlur={field.handleBlur}
                  onChange={(e) => field.handleChange(Number(e.target.value))}
                  type="number"
                  inputMode="numeric"
                  placeholder="Starting Balance"
                  className={startingBalacneInputClass}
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
