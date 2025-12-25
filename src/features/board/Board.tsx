import { useDispatch } from "react-redux";
import { useAppSelector } from "../../store";
import { Square } from "./components/Square";
import { makeMove } from "./boardSlice";
import { getWinner } from "../../util/winner";

export const Board = () => {
  const { squares, isXTurn } = useAppSelector((state) => state.board);
  const dispatch = useDispatch();
  const winner = getWinner(squares);
  const isDraw = squares.every((item) => item !== null);

  const getLabel = () => {
    if (isDraw) {
      return "Draw";
    } else if (winner) {
      return `Winner: ${winner.player}`;
    } else {
      return `Next player: ${isXTurn ? "X" : "O"}`;
    }
  };

  return (
    <>
      <p>{getLabel()}</p>
      <div className="board">
        {squares.map((value, index) => (
          <Square
            value={value}
            key={index}
            onClick={() => dispatch(makeMove(index))}
            disabled={winner !== null || isDraw}
          />
        ))}
      </div>
    </>
  );
};
