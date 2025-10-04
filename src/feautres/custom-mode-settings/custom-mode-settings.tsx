import styles from "./custom-mods-settings.module.scss";

import { SettingsForm } from "./components/form";
import { SettingsTitle } from "./components/title";

export const CustomModeSettings = () => {
  return (
    <div className={styles.customModeSettings}>
      <SettingsTitle />
      <SettingsForm />
    </div>
  );
};
