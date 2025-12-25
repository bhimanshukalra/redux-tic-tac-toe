import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { getWinner } from "../../util/winner";

export type Square = "X" | "O" | null;

export interface BoardState {
  squares: Square[];
  isXTurn: boolean;
}

const initialState: BoardState = {
  squares: Array(9).fill(null),
  isXTurn: true,
};

export const boardSlice = createSlice({
  name: "board",
  initialState,
  reducers: {
    makeMove: (state, payload: PayloadAction<number>) => {
      const index = payload.payload;
      if (state.squares[index] !== null) {
        return;
      }
      if (getWinner(state.squares)) {
        return;
      }
      state.squares[index] = state.isXTurn ? "X" : "O";
      state.isXTurn = !state.isXTurn;
    },
  },
});

export const { makeMove } = boardSlice.actions;

export default boardSlice.reducer;
