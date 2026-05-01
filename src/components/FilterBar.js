import styles from './FilterBar.module.css';

export default function FilterBar({ filters, onChange, total, filtered }) {
  function handle(key, value) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className={styles.bar}>
      <div className={styles.left}>
        <input
          type="text"
          placeholder="Search by name..."
          value={filters.name}
          onChange={e => handle('name', e.target.value)}
          className={styles.search}
        />
        <select
          value={filters.status}
          onChange={e => handle('status', e.target.value)}
          className={styles.select}
        >
          <option value="all">All Status</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
        <div className={styles.dateGroup}>
          <label>From</label>
          <input
            type="date"
            value={filters.dueDateFrom}
            onChange={e => handle('dueDateFrom', e.target.value)}
            className={styles.dateInput}
          />
          <label>To</label>
          <input
            type="date"
            value={filters.dueDateTo}
            onChange={e => handle('dueDateTo', e.target.value)}
            className={styles.dateInput}
          />
        </div>
        {(filters.name || filters.status !== 'all' || filters.dueDateFrom || filters.dueDateTo) && (
          <button
            className={styles.clear}
            onClick={() => onChange({ name: '', status: 'all', dueDateFrom: '', dueDateTo: '' })}
          >
            Clear Filters
          </button>
        )}
      </div>
      <span className={styles.count}>
        {filtered} of {total} task{total !== 1 ? 's' : ''}
      </span>
    </div>
  );
}
