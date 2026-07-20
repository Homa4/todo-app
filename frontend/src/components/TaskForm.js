'use client';
import { useState } from 'react';

export default function TaskForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState(5);
  const [error, setError] = useState('');

  const submit = async () => {
    if (!title.trim()) return setError('Enter a task title');
    setError('');
    try {
      await onAdd({ title, priority });
      setTitle('');
      setPriority(5);
    } catch (e) {
      setError(e.message);
    }
  };

  return (
    <div className="rounded-xl border border-line bg-white p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="What needs to be done?"
          className="flex-1 rounded-lg border border-line px-3 py-2 outline-none focus:border-moss"
        />
        <label className="flex items-center gap-2 text-sm text-ink/70">
          Priority
          <input
            type="number"
            min={1}
            max={10}
            value={priority}
            onChange={(e) => setPriority(Number(e.target.value))}
            className="w-16 rounded-lg border border-line px-2 py-2 text-center outline-none focus:border-moss"
          />
        </label>
        <button
          onClick={submit}
          className="rounded-lg bg-moss px-5 py-2 font-medium text-white transition-colors hover:bg-moss-dark"
        >
          Add task
        </button>
      </div>
      {error && <p className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  );
}
