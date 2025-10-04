// eslint-disable-next-line import/no-relative-parent-imports
import { z } from "@/shared/lib/zod";

// eslint-disable-next-line import/no-relative-parent-imports
import { MaxPlayersCount } from "@/entities/game/model/types";

import { MAX_PLAYERS } from "./constants";

export const createGameShema = z.object({
  maxPlayers: z.custom<MaxPlayersCount>(
    (val) =>
      typeof val === "number" && MAX_PLAYERS.includes(val as MaxPlayersCount),
    { message: "Invalid number of players" }
  ),
  maxBet: z.number().max(10000, "Max 10k").min(100, "Min 100"),
  minBet: z.number().max(5000, "Max 5k").min(1, "Min 1"),
  startingBalance: z.number().min(500, "Min 500").max(3000, "Max 3k"),
});

export type CreateGame = z.infer<typeof createGameShema>;
