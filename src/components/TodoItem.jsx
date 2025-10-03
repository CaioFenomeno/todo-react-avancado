import React, { useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function TodoItem({ task }) {
  const { toggleTask, removeTask } = useContext(TodoContext);

  return (
    <li style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "5px" }}>
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => toggleTask(task.id)}
      />
      <span style={{ textDecoration: task.done ? "line-through" : "none" }}>
        {task.text}
      </span>
      <button onClick={() => removeTask(task.id)}>❌</button>
    </li>
  );
}
