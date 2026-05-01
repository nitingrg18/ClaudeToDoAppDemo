import { useState } from 'react';
import styles from './AddTodo.module.css';

export default function AddTodo({ onAdd }) {
  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim()) {
      setError('Task name is required.');
      return;
    }
    onAdd(title, dueDate);
    setTitle('');
    setDueDate('');
    setError('');
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <h2 className={styles.heading}>Add New Task</h2>
      <div className={styles.row}>
        <div className={styles.field}>
          <label htmlFor="title">Task Name</label>
          <input
            id="title"
            type="text"
            placeholder="What needs to be done?"
            value={title}
            onChange={e => { setTitle(e.target.value); setError(''); }}
          />
          {error && <span className={styles.error}>{error}</span>}
        </div>
        <div className={styles.field}>
          <label htmlFor="dueDate">Due Date</label>
          <input
            id="dueDate"
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>
        <button type="submit" className={styles.btn}>+ Add Task</button>
      </div>
    </form>
  );
}
