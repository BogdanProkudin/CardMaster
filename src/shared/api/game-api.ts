import { baseApi } from "./base-api";
import { ErrorResponse } from "./contracts/common";
import { CreateGameDTO, CreateGameResponse } from "./contracts/game";

export const gameApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    createGame: builder.mutation<CreateGameResponse, CreateGameDTO>({
      query: (body) => ({
        url: "/api/v1/rooms/create",
        method: "POST",
        body,
      }),

      invalidatesTags: ["Game"],

      transformErrorResponse: (response: ErrorResponse) => {
        return {
          status: response.status,
          message: response.data?.message || "Creating game is failed",
          errors: response.data?.errors || [],
        };
      },
    }),
  }),
});

export const { useCreateGameMutation } = gameApi;
