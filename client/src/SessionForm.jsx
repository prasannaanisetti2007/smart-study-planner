import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { api } from './api';

const empty = { subject: '', topic: '', studyDate: '', duration: '', reminderTime: '', status: 'Pending' };
const fields = [['subject', 'Subject'], ['topic', 'Topic'], ['studyDate', 'Study date', 'date'],
  ['duration', 'Duration (minutes)', 'number'], ['reminderTime', 'Reminder time', 'time']];

export default function SessionForm() {
  const { id } = useParams();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return setForm(empty);
    api(`/sessions/${id}`)
      .then(s => setForm({ ...s, studyDate: s.studyDate.slice(0, 10) }))
      .catch(e => setError(e.message));
  }, [id]);

  async function submit(e) {
    e.preventDefault();
    if (!form.subject.trim() || !form.topic.trim()) return setError('Enter a subject and topic');
    if (!(Number(form.duration) > 0)) return setError('Duration must be greater than 0');
    try {
      await api(id ? `/sessions/${id}` : '/sessions', id ? 'PUT' : 'POST', form);
      navigate('/');
    } catch (err) { setError(err.message); }
  }

  return (
    <main>
      <h1>{id ? 'Edit session' : 'Add session'}</h1>
      <form onSubmit={submit}>
        {fields.map(([name, label, type = 'text']) => (
          <label key={name}>{label}
            <input type={type} min={type === 'number' ? 1 : undefined} value={form[name]} required
              onChange={e => setForm({ ...form, [name]: e.target.value })} />
          </label>
        ))}
        {error && <p className="error">{error}</p>}
        <button>Save session</button>
      </form>
      <p><Link to="/">Back to dashboard</Link></p>
    </main>
  );
}
