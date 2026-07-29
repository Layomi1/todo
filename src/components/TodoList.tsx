import { useState } from "react";
import db from "../db.json";
import TodoItem from "./TodoItem";
const TodoList = () => {
  const [todos, setTodos] = useState(db.todos);

  const handleDelete = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };
  const handleEdit = () => {};

  return (
    <ul className="todo-list grid gap-4">
      {todos.map((todo) => (
        <li key={todo.id}>
          <TodoItem
            todoText={todo.todoText}
            handleDelete={() => handleDelete(todo.id)}
            handleEdit={handleEdit}
          />
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
