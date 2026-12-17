import { useCallback, useEffect, useState } from 'react';
import { api } from './api.js';
import ApplicationForm from './components/ApplicationForm.jsx';
import ApplicationList, { STATUSES } from './components/ApplicationList.jsx';

export default function App() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState({ q: '', status: '' });
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);
  const reload = useCallback(() => setVersion((v) => v + 1), []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFilter((current) => current.q === search ? current : { ...current, q: search });
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let stale = false; // ignore responses that arrive out of order
    api.list(filter)
      .then((data) => { if (!stale) { setItems(data); setError(''); } })
      .catch((err) => !stale && setError(err.message))
      .finally(() => !stale && setLoading(false));
    return () => { stale = true; };
  }, [filter, version]);

  async function run(action) {
    try {
      await action();
      setError('');
      reload();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function save(values) {
    const ok = await run(() => (editing ? api.update(editing._id, values) : api.create(values)));
    if (ok) setEditing(null);
    return ok;
  }

  return (
    <main>
      <h1>Job Tracker</h1>
      <ApplicationForm key={editing?._id ?? 'new'} initial={editing} onSave={save}
        onCancel={() => setEditing(null)} />
      {error && <p role="alert">{error}</p>}
      <div className="row">
        <input aria-label="Search" placeholder="Search company or role" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Filter by status" value={filter.status}
          onChange={(e) => setFilter({ ...filter, status: e.target.value })}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>
      {loading ? <p>Loading…</p> : (
        <ApplicationList items={items} onEdit={setEditing}
          onStatus={(id, status) => run(() => api.update(id, { status }))}
          onDelete={async (a) => {
            if (!window.confirm(`Delete ${a.company}?`)) return;
            const ok = await run(() => api.remove(a._id));
            if (ok && editing?._id === a._id) setEditing(null);
          }} />
      )}
    </main>
  );
}
