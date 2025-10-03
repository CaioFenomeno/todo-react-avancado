import React, {  useState, useMemo, useContext} from "react";
import { TodoContext } from "../context/TodoContext";
import TodoItem from "./TodoItem";

export default function TodoFilters() {
    const { tasks } = useContext(TodoContext);
    const [filter, setFilter] = useState("all");

    const filteredTasks = useMemo(() => {
        if (filter  ===  "done") return tasks.filter((t) => t.done);
        if (filter === "pending") return tasks.filter((t) => !t.done);
        return tasks;
    }, [tasks, filter]);

    return (
        <div style={{marginBottom: "10px"}}>
            <button onClick={() => setFilter("all")}>Todas</button>
            <button onClick={() => setFilter("done")}>Concluídas</button>
            <button onClick={() => setFilter("pending")}>Pendentes</button>

            {filteredTasks.length === 0 ? (
                <p>Nenhuma tarefa disponível</p>
            ) : (
                <ul>
                    {filteredTasks.map((task) => (
                        <TodoItem key={task.id} task={task} />
                    ))}
                </ul>
            )}
        </div>
    );
}
