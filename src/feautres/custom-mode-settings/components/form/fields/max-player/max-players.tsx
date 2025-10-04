import { useMemo, useState } from "react";
import Image from "next/image";

import styles from "./max-players.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { CreateGameFormApi } from "@/shared/hook/choose-mode/use-create-room";

// eslint-disable-next-line import/no-relative-parent-imports
import { MAX_PLAYERS } from "@/feautres/custom-mode-settings/model/constants";
// eslint-disable-next-line import/no-relative-parent-imports
import { createGameShema } from "@/feautres/custom-mode-settings/model/shema";

type MaxPlayersType = {
  //   onClick: (selectedOption: MaxPlayersCount) => void;
  //   value: MaxPlayersCount;
  form: CreateGameFormApi;
};

export const MaxPlayers = ({ form }: MaxPlayersType) => {
  const defaultValue = form.getFieldValue("maxPlayers");
  const [value, setValue] = useState(defaultValue);

  const activeIndex = useMemo(() => {
    return MAX_PLAYERS.findIndex((v) => v === value);
  }, [value]);

  return (
    <form.Field
      validators={{
        onSubmit: createGameShema.shape.maxPlayers,
      }}
      name="maxPlayers"
      children={(field) => (
        <div className={styles.maxPlayersContainer}>
          <div className={styles.maxPlayerLeft}>
            <Image
              className={styles.maxPlayerIcon}
              width={60}
              height={60}
              alt="max-player-icon"
              src="/max-player-icon.png"
            />
            <span> Number of players</span>
          </div>
          <div
            style={{
              ["--count" as string]: MAX_PLAYERS.length,
              ["--active-index" as string]: activeIndex,
            }}
            className={styles.maxPlayerRight}
          >
            {MAX_PLAYERS.map((count) => {
              return (
                <button
                  type="button"
                  id="player-count"
                  role="player-select"
                  className={styles.maxPlayerOption}
                  onClick={() => {
                    field.handleChange(count);
                    setValue(count);
                  }}
                  key={count}
                >
                  {count}
                </button>
              );
            })}
          </div>
        </div>
      )}
    />
  );
};
