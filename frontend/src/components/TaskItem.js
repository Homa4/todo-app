'use client';

const priorityTone = (p) =>
  p >= 8 ? 'bg-red-100 text-red-700'
  : p >= 5 ? 'bg-amber-100 text-amber-700'
  : 'bg-emerald-100 text-emerald-700';

export default function TaskItem({ task, onToggle, onDelete, onPriority }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3">
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => onToggle(task)}
        className="size-5 accent-moss"
        aria-label={`Mark "${task.title}" as ${task.done ? 'undone' : 'done'}`}
      />
      <span className={`flex-1 ${task.done ? 'text-ink/40 line-through' : ''}`}>
        {task.title}
      </span>
      <select
        value={task.priority}
        onChange={(e) => onPriority(task, Number(e.target.value))}
        className={`rounded-full px-2 py-1 text-xs font-semibold outline-none ${priorityTone(task.priority)}`}
        aria-label="Priority"
      >
        {Array.from({ length: 10 }, (_, i) => i + 1).map((p) => (
          <option key={p} value={p}>P{p}</option>
        ))}
      </select>
      <button
        onClick={() => onDelete(task)}
        className="text-ink/40 transition-colors hover:text-red-600"
        aria-label={`Delete "${task.title}"`}
      >
        ✕
      </button>
    </li>
  );
}
