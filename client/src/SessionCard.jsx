import { Link } from 'react-router-dom';

export default function SessionCard({ session: s, label, onToggle, onDelete }) {
  return (
    <li className={label.replace(' ', '-').toLowerCase()}>
      <div>
        <strong>{s.subject}: {s.topic}</strong>
        <div>{s.studyDate.slice(0, 10)} at {s.reminderTime}, {s.duration} min</div>
        {label && <b>{label}</b>}
      </div>
      <div className="actions">
        <button onClick={() => onToggle(s)}>{s.status === 'Completed' ? 'Mark pending' : 'Complete'}</button>
        <Link to={`/edit/${s._id}`}>Edit</Link>
        <button onClick={() => onDelete(s)}>Delete</button>
      </div>
    </li>
  );
}
