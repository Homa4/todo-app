'use client';
import { useCallback, useEffect, useState } from 'react';
import { api } from '@/lib/api';
import TaskForm from '@/components/TaskForm';
import Toolbar from '@/components/Toolbar';
import TaskItem from '@/components/TaskItem';

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('desc');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    try {
      setError('');
      setTasks(await api.list({ search, status, sort }));
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, [search, status, sort]);

  useEffect(() => {
    const t = setTimeout(load, search ? 300 : 0);
    return () => clearTimeout(t);
  }, [load, search]);

  const addTask = async (data) => { await api.create(data); load(); };
  const toggle = async (task) => { await api.update(task.id, { done: !task.done }); load(); };
  const setPriority = async (task, priority) => { await api.update(task.id, { priority }); load(); };
  const remove = async (task) => { await api.remove(task.id); load(); };

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <header className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Tasks</h1>
        <p className="text-sm text-ink/60">
          {tasks.filter((t) => !t.done).length} active · {tasks.filter((t) => t.done).length} done
        </p>
      </header>

      <div className="flex flex-col gap-4">
        <TaskForm onAdd={addTask} />
        <Toolbar
          search={search} onSearch={setSearch}
          status={status} onStatus={setStatus}
          sort={sort} onSort={setSort}
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        {loading ? (
          <p className="py-8 text-center text-ink/50">Loading…</p>
        ) : tasks.length === 0 ? (
          <p className="py-8 text-center text-ink/50">No tasks yet. Add your first one above.</p>
        ) : (
          <ul className="flex flex-col gap-2">
            {tasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={toggle}
                onDelete={remove}
                onPriority={setPriority}
              />
            ))}
          </ul>
        )}
      </div>
    </main>
  );
}
