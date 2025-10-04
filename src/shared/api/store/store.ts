import { configureStore } from "@reduxjs/toolkit";

// eslint-disable-next-line import/no-relative-parent-imports
import { baseApi } from "@/shared/api/base-api";

// eslint-disable-next-line import/no-relative-parent-imports
import { gameReduce } from "@/entities/game/model/game.slice";
// eslint-disable-next-line import/no-relative-parent-imports
import { authReduce } from "@/entities/user/model/auth.slice";

export const makeStore = () => {
  return configureStore({
    reducer: {
      [baseApi.reducerPath]: baseApi.reducer,
      auth: authReduce,
      game: gameReduce,
    },
    middleware: (gDM) =>
      gDM({
        serializableCheck: false,
      }).concat(baseApi.middleware),
    devTools: process.env.NODE_ENV !== "production",
  });
};

export type AppStore = ReturnType<typeof makeStore>;
export type AppDispatch = AppStore["dispatch"];
export type RootState = ReturnType<AppStore["getState"]>;
