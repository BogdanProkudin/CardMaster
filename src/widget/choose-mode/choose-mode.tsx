import styles from "./choose-mode.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { CustomModeSettings } from "@/feautres/custom-mode-settings";
// eslint-disable-next-line import/no-relative-parent-imports
import { SelectGameMode } from "@/feautres/select-game-mode";

export const ChooseMode = () => {
  return (
    <section className={styles.chooseModeContainer}>
      <h1>BlackJack</h1>
      <SelectGameMode />
      <CustomModeSettings />
    </section>
  );
};
