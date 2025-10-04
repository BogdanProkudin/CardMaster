// src/shared/store/auth.slice.ts
import { createSlice } from "@reduxjs/toolkit";

import { GameOptions } from "./types";

export type GameState = {
  selectedMode: GameOptions;
};

const initialState: GameState = {
  selectedMode: "classic",
};

const gameSlice = createSlice({
  name: "game",
  initialState,
  reducers: {
    setSelectedMode(state, action) {
      state.selectedMode = action.payload;
    },
  },
});

export const { setSelectedMode } = gameSlice.actions;
export const gameReduce = gameSlice.reducer;
