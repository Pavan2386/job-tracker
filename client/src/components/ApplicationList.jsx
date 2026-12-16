export const STATUSES = ['Applied', 'Interview', 'Offer', 'Rejected'];

export default function ApplicationList({ items, onStatus, onEdit, onDelete }) {
  if (!items.length) return <p>No applications found. Add one above or change the filters.</p>;
  return (
    <ul>
      {items.map((a) => (
        <li key={a._id} data-status={a.status}>
          <div>
            <strong>{a.role}</strong> at {a.company}
            <small>{new Date(a.appliedOn).toLocaleDateString()} {a.notes}</small>
          </div>
          <select aria-label={`Status for ${a.company}`} value={a.status}
            onChange={(e) => onStatus(a._id, e.target.value)}>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={() => onEdit(a)}>Edit</button>
          <button onClick={() => onDelete(a)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
