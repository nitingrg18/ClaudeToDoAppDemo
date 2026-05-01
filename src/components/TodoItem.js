import styles from './TodoItem.module.css';

function formatDate(dateStr) {
  if (!dateStr) return null;
  const [year, month, day] = dateStr.split('-');
  return new Date(year, month - 1, day).toLocaleDateString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric'
  });
}

function getDueDateStatus(dateStr) {
  if (!dateStr) return null;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [year, month, day] = dateStr.split('-');
  const due = new Date(year, month - 1, day);
  if (due < today) return 'overdue';
  if (due.getTime() === today.getTime()) return 'today';
  return 'upcoming';
}

export default function TodoItem({ todo, onToggle, onDelete }) {
  const dueDateStatus = getDueDateStatus(todo.dueDate);
  const isCompleted = todo.status === 'completed';

  return (
    <div className={`${styles.item} ${isCompleted ? styles.completed : ''}`}>
      <button
        className={`${styles.check} ${isCompleted ? styles.checked : ''}`}
        onClick={() => onToggle(todo.id)}
        aria-label={isCompleted ? 'Mark pending' : 'Mark complete'}
      >
        {isCompleted && (
          <svg viewBox="0 0 12 10" fill="none">
            <path d="M1 5l3.5 3.5L11 1" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
      </button>

      <div className={styles.content}>
        <span className={styles.title}>{todo.title}</span>
        {todo.dueDate && (
          <span className={`${styles.due} ${styles[dueDateStatus]}`}>
            {dueDateStatus === 'overdue' && !isCompleted ? 'Overdue · ' : ''}
            {dueDateStatus === 'today' && !isCompleted ? 'Due Today · ' : ''}
            {formatDate(todo.dueDate)}
          </span>
        )}
      </div>

      <span className={`${styles.badge} ${styles[todo.status]}`}>
        {todo.status}
      </span>

      <button
        className={styles.delete}
        onClick={() => onDelete(todo.id)}
        aria-label="Delete task"
      >
        <svg viewBox="0 0 14 16" fill="none">
          <path d="M1 3h12M5 3V1h4v2M6 7v5M8 7v5M2 3l1 11h8l1-11H2z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}
