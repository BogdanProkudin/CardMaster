"use client";

import cn from "classnames";

import styles from "./select-game-mode.module.scss";

import {
  useAppDispatch,
  useAppSelector,
  // eslint-disable-next-line import/no-relative-parent-imports
} from "@/shared/hook/redux/redux-hooks";

// eslint-disable-next-line import/no-relative-parent-imports
import { setSelectedMode } from "@/entities/game/model/game.slice";
// eslint-disable-next-line import/no-relative-parent-imports
import { GameOptions } from "@/entities/game/model/types";

import { GameMode } from "./components/game-mode";
import { GAME_MODE_OPTIONS } from "./model/game-mode-options";

export const SelectGameMode = () => {
  const selectedMode = useAppSelector((state) => state.game.selectedMode);

  const dispatch = useAppDispatch();

  const handleSelectMode = (mode: GameOptions) => {
    dispatch(setSelectedMode(mode));
  };

  const gameModeContainerClass = cn(styles.gameModeContainer, {
    [styles.active]: selectedMode === "classic",
  });

  return (
    <div className={styles.selectGameModeContainer}>
      <div className={gameModeContainerClass}>
        {GAME_MODE_OPTIONS.map((mode, index) => {
          return (
            <GameMode
              isSelected={selectedMode === mode}
              key={index}
              isSecondSelected={selectedMode === "multiplayer"}
              onClick={handleSelectMode}
              index={index}
              mode={mode}
            />
          );
        })}
      </div>
    </div>
  );
};
