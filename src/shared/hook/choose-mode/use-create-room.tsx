import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "@tanstack/react-form";

// eslint-disable-next-line import/no-relative-parent-imports
import { CommonErrorType } from "@/shared/api/contracts/common";
// eslint-disable-next-line import/no-relative-parent-imports
import { useCreateGameMutation } from "@/shared/api/game-api";

// eslint-disable-next-line import/no-relative-parent-imports
import { useAppSelector } from "../redux/redux-hooks";

import {
  MAX_PLAYERS,
  ROOM_TYPES,
  // eslint-disable-next-line import/no-relative-parent-imports
} from "@/feautres/custom-mode-settings/model/constants";

export const useCreateGameRoom = () => {
  const [error, setError] = useState<string | null>(null);

  const router = useRouter();

  const [createGame, { isLoading }] = useCreateGameMutation();

  const selectedMode = useAppSelector((state) => state.game.selectedMode);

  const form = useForm({
    defaultValues: {
      maxPlayers: MAX_PLAYERS[0],
      maxBet: 0,
      minBet: 0,
      startingBalance: 0,
      roomType: ROOM_TYPES.PUBLIC,
    },

    onSubmit: async ({ value }) => {
      try {
        if (value.maxBet < value.minBet) {
          setError("Min bet cannot be greater than max bet");
          return;
        }

        const data = {
          ...value,
          gameMode: selectedMode,
        };
        setError(null);
        const result = await createGame(data);

        if (result.error) {
          const error = result.error as CommonErrorType;
          setError(error.message);
          return;
        }
        if (result.data.roomId) {
          router.push(`room/${result.data.roomId}`);
        }
      } catch (e: unknown) {
        const knownError = e as CommonErrorType;

        setError(knownError.message ?? "Ошибка отправки");
      }
    },
  });

  return { form, isLoading, error };
};

export type CreateGameFormApi = ReturnType<typeof useCreateGameRoom>["form"];
