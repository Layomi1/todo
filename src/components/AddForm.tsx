import { useState } from "react";

const AddForm = () => {
  const [todo, setTodo] = useState("");
  return (
    <div className="add_form w-full ">
      <input
        type="text"
        id="todo"
        className="w-[85%] bg-white h-10 rounded-tl-md rounded-bl-md"
        placeholder="Enter to-do"
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
      />
      <button className="w-[15%] h-10 rounded-tr-md rounded-br-md text-white">
        +<span className="uppercase font-semibold">Add Task</span>
      </button>
    </div>
  );
};

export default AddForm;
