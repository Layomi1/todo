import { useState } from "react";
import TodoTab from "./TodoTab";

const TodoTabs = () => {
  const [all, setAll] = useState(false);
  const [pending, setPending] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [important, setImportant] = useState(false);

  return (
    <div className="todo-tabs w-full flex flex-wrap gap-2 md:gap-0 bg-gray-100  md:flex-nowrap items-baseline md:items-center  justify-between">
      <input
        type="search"
        name="search"
        id="search"
        placeholder="Search"
        className="bg-white w-20 h-8 md:w-80 rounded-md border-[0.7px] border-gray-400"
      />

      <TodoTab onClick={() => setAll((prev) => !prev)}>All</TodoTab>
      <TodoTab onClick={() => setPending((prev) => !prev)}>Pending</TodoTab>
      <TodoTab onClick={() => setCompleted((prev) => !prev)}>Completed</TodoTab>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="important"
          id="important"
          checked={important}
          onChange={(e) => setImportant(e.target.checked)}
        />
        <label htmlFor="Important" className="text-gray-400 font-bold">
          Important
        </label>
      </div>
    </div>
  );
};

export default TodoTabs;
