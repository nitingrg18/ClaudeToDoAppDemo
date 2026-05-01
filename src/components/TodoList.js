import TodoItem from './TodoItem';
import styles from './TodoList.module.css';

export default function TodoList({ todos, onToggle, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className={styles.empty}>
        <span className={styles.icon}>📋</span>
        <p>No tasks found</p>
      </div>
    );
  }

  return (
    <div className={styles.list}>
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
