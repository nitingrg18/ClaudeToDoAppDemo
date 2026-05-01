import { useState, useMemo } from 'react';
import { useTodos } from './hooks/useTodos';
import AddTodo from './components/AddTodo';
import FilterBar from './components/FilterBar';
import TodoList from './components/TodoList';
import LoginPage from './components/LoginPage';
import './App.css';

const DEFAULT_FILTERS = { name: '', status: 'all', dueDateFrom: '', dueDateTo: '' };

function applyFilters(todos, filters) {
  return todos.filter(todo => {
    if (filters.name && !todo.title.toLowerCase().includes(filters.name.toLowerCase())) {
      return false;
    }
    if (filters.status !== 'all' && todo.status !== filters.status) {
      return false;
    }
    if (filters.dueDateFrom) {
      if (!todo.dueDate || todo.dueDate < filters.dueDateFrom) return false;
    }
    if (filters.dueDateTo) {
      if (!todo.dueDate || todo.dueDate > filters.dueDateTo) return false;
    }
    return true;
  });
}

function getStoredUser() {
  return localStorage.getItem('todo_logged_in_user') || null;
}

export default function App() {
  const [loggedInUser, setLoggedInUser] = useState(getStoredUser);
  const { todos, addTodo, toggleTodo, deleteTodo } = useTodos();
  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const filteredTodos = useMemo(() => applyFilters(todos, filters), [todos, filters]);

  const stats = useMemo(() => ({
    total: todos.length,
    pending: todos.filter(t => t.status === 'pending').length,
    completed: todos.filter(t => t.status === 'completed').length,
  }), [todos]);

  function handleLogin(username) {
    localStorage.setItem('todo_logged_in_user', username);
    setLoggedInUser(username);
  }

  function handleLogout() {
    localStorage.removeItem('todo_logged_in_user');
    setLoggedInUser(null);
  }

  if (!loggedInUser) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-inner">
          <div className="brand">
            <span className="brand-icon">&#10003;</span>
            <h1>TodoApp</h1>
          </div>
          <div className="stats">
            <div className="stat">
              <span className="stat-value">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat">
              <span className="stat-value pending">{stats.pending}</span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat">
              <span className="stat-value done">{stats.completed}</span>
              <span className="stat-label">Done</span>
            </div>
          </div>
          <div className="user-bar">
            <span className="username">Hi, {loggedInUser}</span>
            <button className="logout-btn" onClick={handleLogout}>Sign Out</button>
          </div>
        </div>
      </header>

      <main className="main">
        <AddTodo onAdd={addTodo} />
        <FilterBar
          filters={filters}
          onChange={setFilters}
          total={todos.length}
          filtered={filteredTodos.length}
        />
        <TodoList
          todos={filteredTodos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
        />
      </main>
    </div>
  );
}
