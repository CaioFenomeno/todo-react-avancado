import  { createContext, useState, useEffect } from 'react';
import useLocalStorage from '../hooks/useLocalStorage';

export const TodoContext = createContext();

export function TodoProvider({ children }) {
    
    const  [tasks, setTasks] = useLocalStorage("tasks", []);

    const  addTask  = (text) => {
        setTasks([...tasks, { id: Date.now(),  text, done: false }]);
    };

    const toggleTask = (id) => {
        setTasks(
            tasks.map((t) =>
                t.id === id ? { ...t, done: !t.done } : t
            )
        );
    };

    const removeTask = (id) => {
        setTasks(tasks.filter((t) => t.id !== id));
    };

    return (
        <TodoContext.Provider value={{ tasks, addTask, toggleTask, removeTask }}>
            {children}
        </TodoContext.Provider>
    );
}