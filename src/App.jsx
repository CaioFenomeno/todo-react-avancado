import { TodoProvider } from "./context/TodoContext";
import TodoForm from "./components/TodoForm";
import TodoFilters from "./components/TodoFilters";

export default function App() {
  return (
    <TodoProvider>
      <div style={{ maxWidth: "400px", margin: "20px auto" }}>
        <h1>✅ Todo List Avançada</h1>
        <TodoForm />
        <TodoFilters />
      </div>
    </TodoProvider>
  );
}
