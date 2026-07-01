import { taskStore } from '../data/taskStore.js';
import { ApiError } from '../utils/ApiError.js';

/**
 * GET /api/tasks
 * Returns every task, most recently created first.
 */
export const getTasks = (req, res) => {
  const tasks = [...taskStore.getAll()].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  );
  res.status(200).json({ data: tasks, count: tasks.length });
};

/**
 * GET /api/tasks/:id
 */
export const getTaskById = (req, res) => {
  const { id } = req.params; // already coerced to Number by validate middleware
  const task = taskStore.getById(id);

  if (!task) {
    throw ApiError.notFound(`Task with id ${id} not found`);
  }

  res.status(200).json({ data: task });
};

/**
 * POST /api/tasks
 */
export const createTask = (req, res) => {
  const { text } = req.body;
  const newTask = taskStore.create({ text });
  res.status(201).json({ data: newTask });
};

/**
 * PUT /api/tasks/:id
 */
export const updateTask = (req, res) => {
  const { id } = req.params;
  const updated = taskStore.update(id, req.body);

  if (!updated) {
    throw ApiError.notFound(`Task with id ${id} not found`);
  }

  res.status(200).json({ data: updated });
};

/**
 * DELETE /api/tasks/:id
 */
export const deleteTask = (req, res) => {
  const { id } = req.params;
  const wasDeleted = taskStore.remove(id);

  if (!wasDeleted) {
    throw ApiError.notFound(`Task with id ${id} not found`);
  }

  res.status(204).end();
};
