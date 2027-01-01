import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from './api';
import SessionCard from './SessionCard.jsx';

const pad = n => String(n).padStart(2, '0');

export default function Dashboard() {
  const [sessions, setSessions] = useState([]);
  const [now, setNow] = useState(new Date());
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const load = () => api('/sessions').then(setSessions).catch(e => setError(e.message));
  useEffect(() => {
    load();
    const timer = setInterval(() => setNow(new Date()), 15000); // refresh reminder labels
    return () => clearInterval(timer);
  }, []);

  const today = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}`;
  const day = s => s.studyDate.slice(0, 10);

  function label(s) {
    if (s.status === 'Completed') return 'Completed';
    if (day(s) < today) return 'Overdue';
    if (day(s) === today && s.reminderTime <= time) return 'Due Now';
    return '';
  }

  const act = async fn => {
    try { await fn(); await load(); } catch (e) { setError(e.message); }
  };
  const toggle = s => act(() => api(`/sessions/${s._id}`, 'PUT',
    { status: s.status === 'Completed' ? 'Pending' : 'Completed' }));
  const remove = s => window.confirm('Delete this session?') && act(() => api(`/sessions/${s._id}`, 'DELETE'));

  const todays = sessions.filter(s => day(s) === today);
  const done = todays.filter(s => s.status === 'Completed');
  const minutes = done.reduce((sum, s) => sum + s.duration, 0);

  const list = (title, items) => (
    <section>
      <h2>{title}</h2>
      {items.length === 0 ? <p>No sessions here.</p> : (
        <ul>{items.map(s => <SessionCard key={s._id} session={s} label={label(s)} onToggle={toggle} onDelete={remove} />)}</ul>
      )}
    </section>
  );

  return (
    <main>
      <h1>Hello, {localStorage.getItem('name')}</h1>
      <nav>
        <Link to="/add">Add session</Link>
        <button onClick={() => { localStorage.clear(); navigate('/login'); }}>Log out</button>
      </nav>
      {error && <p className="error">{error}</p>}
      <p className="progress">Today: {done.length} of {todays.length} sessions completed, {minutes} minutes studied</p>
      <progress value={done.length} max={todays.length || 1} />
      {list("Today's sessions", todays)}
      {list('Other sessions', sessions.filter(s => day(s) !== today))}
    </main>
  );
}
