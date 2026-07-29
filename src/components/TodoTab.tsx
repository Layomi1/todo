import type { FC } from "react";

interface ButtonProps {
  children: string;
  onClick: () => void;
}

const TodoTab: FC<ButtonProps> = ({ children, onClick }) => {
  return (
    <button
      className="todo-btn bg-white border-[0.7px] border-gray-400 text-gray-400 text-sm rounded-md font-bold active:text-black cursor-pointer"
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default TodoTab;
