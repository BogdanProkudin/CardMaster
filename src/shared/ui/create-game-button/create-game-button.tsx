import cn from "classnames";

import styles from "./create-game-button.module.scss";

type CreateGameButtonProps = {
  error: string | null;
  isLoading: boolean;
};

export const CreateGameButton = ({
  error,
  isLoading,
}: CreateGameButtonProps) => {
  const createGameButtonClass = cn(styles.createGameButton, {
    [styles.loading]: isLoading,
  });

  return (
    <div>
      {error && <span className={styles.error}>{error}</span>}
      <button className={createGameButtonClass} type="submit">
        {isLoading ? "Creating..." : "Create"}
      </button>
    </div>
  );
};
