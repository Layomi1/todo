import TodoTabs from "./TodoTabs";
import AddForm from "./AddForm";
import TodoList from "./TodoList";

const TodoContainer = () => {
  return (
    <main className="todo-container h-full bg-blue-100 grid gap-6">
      <TodoTabs />
      <AddForm />
      <TodoList />
    </main>
  );
};

export default TodoContainer;
