import type { Square as SquareType } from "../boardSlice";

interface SquareProps {
  value: SquareType;
  onClick: () => void;
  disabled: boolean;
}

export const Square = ({ value, onClick, disabled }: SquareProps) => {
  return (
    <button onClick={onClick} disabled={disabled}>
      {value}
    </button>
  );
};
