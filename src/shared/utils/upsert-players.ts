// eslint-disable-next-line import/no-relative-parent-imports
import { Player } from "@/entities/seat/model/types";

export const upsertPlayers = (
  playersList: Player[],
  newPlayer: Player
): Player[] => {
  const idx = playersList.findIndex(
    (player) => player.userId._id === newPlayer.userId._id
  );
  //   console.log("IDX", idx, "LIST", playersList, "NEW PLAYER", newPlayer);
  if (idx > 0) {
    const updated = [...playersList];
    updated[idx] = { ...updated[idx], ...newPlayer };
    return updated;
  }
  return [...playersList, newPlayer];
};
