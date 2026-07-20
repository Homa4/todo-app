import { Router } from "express";
import db from "../db.js";

const router = Router();

const toTask = (row) => ({ ...row, done: Boolean(row.done) });

router.get("/", (req, res) => {
  const { search = "", status = "all", sort } = req.query;

  const where = [];
  const params = {};

  if (search.trim()) {
    where.push("title LIKE :search");
    params.search = `%${search.trim()}%`;
  }
  if (status === "done") where.push("done = 1");
  if (status === "undone") where.push("done = 0");

  let sql = "SELECT * FROM tasks";
  if (where.length) sql += " WHERE " + where.join(" AND ");
  sql +=
    sort === "asc" || sort === "desc"
      ? ` ORDER BY priority ${sort.toUpperCase()}, id DESC`
      : " ORDER BY id DESC";

  res.json(db.prepare(sql).all(params).map(toTask));
});

router.post("/", (req, res) => {
  const { title, priority = 5 } = req.body;

  if (!title?.trim())
    return res.status(400).json({ error: "Title is required" });
  const p = Number(priority);
  if (!Number.isInteger(p) || p < 1 || p > 10)
    return res
      .status(400)
      .json({ error: "Priority must be an integer from 1 to 10" });

  const info = db
    .prepare("INSERT INTO tasks (title, priority) VALUES (?, ?)")
    .run(title.trim(), p);

  const task = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(info.lastInsertRowid);
  res.status(201).json(toTask(task));
});

router.patch("/:id", (req, res) => {
  const task = db
    .prepare("SELECT * FROM tasks WHERE id = ?")
    .get(req.params.id);
  if (!task) return res.status(404).json({ error: "Task not found" });

  const { title, done, priority } = req.body;
  const next = { ...task };

  if (title !== undefined) {
    if (!title.trim())
      return res.status(400).json({ error: "Title cannot be empty" });
    next.title = title.trim();
  }
  if (done !== undefined) next.done = done ? 1 : 0;
  if (priority !== undefined) {
    const p = Number(priority);
    if (!Number.isInteger(p) || p < 1 || p > 10)
      return res
        .status(400)
        .json({ error: "Priority must be an integer from 1 to 10" });
    next.priority = p;
  }

  db.prepare(
    "UPDATE tasks SET title = ?, done = ?, priority = ? WHERE id = ?",
  ).run(next.title, next.done, next.priority, task.id);

  res.json(toTask(db.prepare("SELECT * FROM tasks WHERE id = ?").get(task.id)));
});

router.delete("/:id", (req, res) => {
  const info = db.prepare("DELETE FROM tasks WHERE id = ?").run(req.params.id);
  if (!info.changes) return res.status(404).json({ error: "Task not found" });
  res.status(204).end();
});

export default router;
