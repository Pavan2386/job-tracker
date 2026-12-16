import { useState } from 'react';

const EMPTY = { company: '', role: '', appliedOn: '', notes: '' };

export default function ApplicationForm({ initial, onSave, onCancel }) {
  const start = initial
    ? { ...EMPTY, company: initial.company, role: initial.role, notes: initial.notes ?? '',
        appliedOn: initial.appliedOn?.slice(0, 10) ?? '' }
    : EMPTY;
  const [values, setValues] = useState(start);
  const [saving, setSaving] = useState(false);
  const bind = (name) => ({
    value: values[name],
    onChange: (e) => setValues({ ...values, [name]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    setSaving(true);
    // An empty date is omitted so the server default applies.
    const ok = await onSave({ ...values, appliedOn: values.appliedOn || undefined });
    setSaving(false);
    if (ok && !initial) setValues(EMPTY);
  }

  return (
    <form onSubmit={submit}>
      <label>Company<input required maxLength={100} {...bind('company')} /></label>
      <label>Role<input required maxLength={100} {...bind('role')} /></label>
      <label>Applied on<input type="date" {...bind('appliedOn')} /></label>
      <label>Notes<input maxLength={500} {...bind('notes')} /></label>
      <button disabled={saving}>{initial ? 'Save changes' : 'Add application'}</button>
      {initial && <button type="button" onClick={onCancel}>Cancel</button>}
    </form>
  );
}
