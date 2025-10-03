import { useState, useContext } from "react";
import { TodoContext } from "../context/TodoContext";

export default function Todoform() {
    const [text, setText] = useState("");
    const { addTask } = useContext(TodoContext);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (text.trim()) {
            addTask(text);
            setText("");
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                value={text}
                onChange={(e)  => setText(e.target.value)}
                placeholder="Digite sua tarefa"
            />
            <button type="submit">Adicionar</button>
        </form>
    );
}