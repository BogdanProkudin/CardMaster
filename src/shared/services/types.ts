// /shared/services/wsTypes.ts

// eslint-disable-next-line import/no-relative-parent-imports
import { RoomWithPlayers } from "@/entities/game/model/types";
// eslint-disable-next-line import/no-relative-parent-imports
import { Player } from "@/entities/seat/model/types";

// Общая форма протокола: stream-события и rpc-события (req/res)
export type WSShape = {
  stream: Record<string, unknown>;
  rpc: Record<string, { req: unknown; res: unknown }>;
};

export interface AppWS extends WSShape {
  stream: {
    "player:joined": { player: Player };
    "player:reconnected": { player: Player };
    "room:state": RoomWithPlayers;
  };
  rpc: {
    "room:join": {
      req: { roomId: string };
      res: { ok: boolean; error?: string };
    };
    "room:get": { req: { roomId: string }; res: RoomWithPlayers };
  };
}
