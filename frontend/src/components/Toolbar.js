'use client';

const STATUSES = [
  { value: 'all', label: 'All' },
  { value: 'undone', label: 'Active' },
  { value: 'done', label: 'Done' },
];

export default function Toolbar({ search, onSearch, status, onStatus, sort, onSort }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
      <input
        value={search}
        onChange={(e) => onSearch(e.target.value)}
        placeholder="Search tasks…"
        className="flex-1 rounded-lg border border-line bg-white px-3 py-2 outline-none focus:border-moss"
      />
      <div className="flex rounded-lg border border-line bg-white p-1">
        {STATUSES.map((s) => (
          <button
            key={s.value}
            onClick={() => onStatus(s.value)}
            className={`rounded-md px-3 py-1 text-sm transition-colors ${
              status === s.value ? 'bg-moss text-white' : 'text-ink/70 hover:text-ink'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>
      <button
        onClick={() => onSort(sort === 'desc' ? 'asc' : 'desc')}
        className="rounded-lg border border-line bg-white px-3 py-2 text-sm text-ink/80 hover:border-moss"
        title="Sort by priority"
      >
        Priority {sort === 'desc' ? '↓' : '↑'}
      </button>
    </div>
  );
}
