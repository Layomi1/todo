import type { FC } from "react";
import { MdEdit } from "react-icons/md";
import { RiDeleteBin6Fill } from "react-icons/ri";

interface TodoItemProps {
  todoText: string;
  handleDelete: () => void;
  handleEdit: () => void;
}
const TodoItem: FC<TodoItemProps> = ({
  todoText,
  handleDelete,
  handleEdit,
}) => {
  return (
    <div className="todo-item bg-white flex justify-between items-center drop-shadow-lg rounded-lg">
      <p>{todoText}</p>
      <article className="flex gap-4">
        <button onClick={handleEdit}>
          <MdEdit />
        </button>
        <button onClick={handleDelete}>
          <RiDeleteBin6Fill />
        </button>
      </article>
    </div>
  );
};

export default TodoItem;
