import cn from "classnames";

import styles from "./help-message.module.scss";

type HelpMessageProps = {
  open: boolean;
  helpText: string;
  index: number;
};

export const HelpMessage = ({ open, helpText, index }: HelpMessageProps) => {
  const tooltipClass = cn(styles.tooltip, {
    [styles.tooltipOpen]: open,
    [styles.firstTooltip]: index === 0,
  });

  return (
    <div id={"tooltipId"} role="tooltip" className={tooltipClass}>
      {helpText}
      <span className={styles.tip} aria-hidden />
    </div>
  );
};
