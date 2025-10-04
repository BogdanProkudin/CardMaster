import { useState } from "react";
import Image from "next/image";
import cn from "classnames";

import styles from "./game-mode.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { GameOptions, HELP_TEXTS } from "@/entities/game/model/types";

// eslint-disable-next-line import/no-relative-parent-imports
import { HelpMessage } from "../help-message";

type GameModeProps = {
  mode: GameOptions;
  index: number;
  onClick: (mode: GameOptions) => void;
  isSelected: boolean;
  isSecondSelected: boolean;
};

export const GameMode = ({
  mode,
  onClick,
  isSelected,
  isSecondSelected,
  index,
}: GameModeProps) => {
  const [isHelpHover, setIsHelpHover] = useState(false);

  const modeOption =
    mode === "classic" ? mode.replace("c", "C") : mode.replace("m", "M");

  const gameModeClass = cn(styles.gameMode, {
    [styles.active]: isSelected,
    [styles.noBorder]: index === 1 || isSecondSelected,
  });

  const helpButtonClass = cn(styles.helpButton, {
    [styles.firstButton]: index === 0,
  });

  return (
    <button onClick={() => onClick(mode)} className={gameModeClass}>
      <span className={styles.gameModeButton}>{modeOption}</span>
      <div
        tabIndex={0}
        onMouseEnter={() => setIsHelpHover(true)}
        onMouseLeave={() => setIsHelpHover(false)}
        onFocus={() => setIsHelpHover(true)}
        onBlur={() => setIsHelpHover(false)}
        onClick={(e) => {
          e.stopPropagation();
          setIsHelpHover((open) => !open);
        }}
        className={helpButtonClass}
      >
        <Image
          className={styles.helpIcon}
          src={"/help-icon.png"}
          width={25}
          height={25}
          alt="help-icon"
        />
        <HelpMessage
          index={index}
          helpText={HELP_TEXTS[mode]}
          open={isHelpHover}
        />
      </div>
    </button>
  );
};
