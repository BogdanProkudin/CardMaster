import {
  GameOptions,
  MaxPlayersCount,
  RoomType,
  // eslint-disable-next-line import/no-relative-parent-imports
} from "@/entities/game/model/types";

// eslint-disable-next-line import/no-relative-parent-imports
import { ROOM_TYPES } from "@/feautres/custom-mode-settings/model/constants";

export type GameDTO = {
  id: string;
  selectedMode: GameOptions;
  maxPlayers: MaxPlayersCount;
  maxBet: number;
  minBet: number;
  startingBalance: number;
  roomType: RoomType;
};

export type CreateGameResponse = {
  roomId: string;
};

export type CreateGameDTO = {
  gameMode: GameOptions;
  maxPlayers: MaxPlayersCount;
  maxBet: number;
  minBet: number;
  startingBalance: number;
  roomType: ROOM_TYPES;
};
