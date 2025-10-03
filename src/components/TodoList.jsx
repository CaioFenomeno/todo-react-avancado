import {useContext} from 'react';
import { TodoContext } from '../context/TodoContext';
import TodoItem from './TodoItem';

export default function TodoList() {
    const { tasks } = useContext(TodoContext);

    if (tasks.length === 0) {
        return <p>Nenhuma tarefa disponível</p>;
    }

    return (
        <ul>
            {tasks.map((task) => (
                <TodoItem key={task.id} task={task} />
            ))}
        </ul>
    );
}