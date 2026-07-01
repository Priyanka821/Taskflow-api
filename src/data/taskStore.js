/**
 * In-memory data store for tasks.
 *
 * This is a temporary persistence layer. It keeps the API's business logic
 * fully decoupled from storage so it can be swapped for a real database
 * (MongoDB, Postgres, etc.) later without touching the controllers.
 */

let tasks = [];
let currentId = 1;

export const taskStore = {
  getAll() {
    return tasks;
  },

  getById(id) {
    return tasks.find((task) => task.id === id);
  },

  create({ text }) {
    const newTask = {
      id: currentId++,
      text: text.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tasks.push(newTask);
    return newTask;
  },

  update(id, updates) {
    const index = tasks.findIndex((task) => task.id === id);
    if (index === -1) return null;

    tasks[index] = {
      ...tasks[index],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    return tasks[index];
  },

  remove(id) {
    const initialLength = tasks.length;
    tasks = tasks.filter((task) => task.id !== id);
    return tasks.length !== initialLength;
  },

  // Exposed for test/dev utilities only.
  _reset() {
    tasks = [];
    currentId = 1;
  },
};
