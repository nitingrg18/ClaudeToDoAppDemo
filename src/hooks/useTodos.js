import { useState, useEffect } from 'react';

const STORAGE_KEY = 'todo_app_tasks';

function loadFromStorage() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function useTodos() {
  const [todos, setTodos] = useState(loadFromStorage);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  function addTodo(title, dueDate) {
    const newTodo = {
      id: Date.now(),
      title: title.trim(),
      dueDate: dueDate || null,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setTodos(prev => [newTodo, ...prev]);
  }

  function toggleTodo(id) {
    setTodos(prev =>
      prev.map(t =>
        t.id === id
          ? { ...t, status: t.status === 'completed' ? 'pending' : 'completed' }
          : t
      )
    );
  }

  function deleteTodo(id) {
    setTodos(prev => prev.filter(t => t.id !== id));
  }

  return { todos, addTodo, toggleTodo, deleteTodo };
}
