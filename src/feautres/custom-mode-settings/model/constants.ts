// eslint-disable-next-line import/no-relative-parent-imports
import { MaxPlayersCount } from "@/entities/game/model/types";

export const MAX_PLAYERS: MaxPlayersCount[] = [2, 4, 6, 8];

export enum ROOM_TYPES {
  PRIVATE = "private",
  PUBLIC = "public",
}
