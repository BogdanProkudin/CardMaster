"use client";

import cn from "classnames";

import styles from "./settings-form.module.scss";

// eslint-disable-next-line import/no-relative-parent-imports
import { useCreateGameRoom } from "@/shared/hook/choose-mode/use-create-room";
import { CreateGameButton } from "@/shared/ui/create-game-button";

import { BetLimits } from "./fields/bet-limits";
import { MaxPlayers } from "./fields/max-player";
import { RoomType } from "./fields/room-type";
import { StartingBalance } from "./fields/starting-balance";

export const SettingsForm = () => {
  const { form, isLoading, error } = useCreateGameRoom();

  const customModeSettingsFormClass = cn(styles.customModeSettingsForm, {
    [styles.error]: error && error.length > 0,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
      role="form"
      className={customModeSettingsFormClass}
    >
      <MaxPlayers form={form} />
      <BetLimits form={form} />
      <StartingBalance form={form} />
      <RoomType form={form} />
      <CreateGameButton isLoading={isLoading} error={error} />
    </form>
  );
};
