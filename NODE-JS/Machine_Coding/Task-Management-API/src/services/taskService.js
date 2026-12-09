const tasks = require("../models/taskModel");

const createTask = ({ title, description }, userId) => {
  const newTask = {
    id: tasks.length + 1,
    title,
    description,
    userId,
  };

  tasks.push(newTask);

  return newTask;
};

const getTasks = (userId) => {
  return tasks.filter((task) => task.userId === userId);
};

const updateTask = (taskId, body, userId) => {
  const task = tasks.find(
    (task) =>
      task.id === Number(taskId) &&
      task.userId === userId
  );

  if (!task) {
    throw new Error("Task not found");
  }

  task.title = body.title || task.title;

  task.description =
    body.description || task.description;

  return task;
};

const deleteTask = (taskId, userId) => {
  const taskIndex = tasks.findIndex(
    (task) =>
      task.id === Number(taskId) &&
      task.userId === userId
  );

  if (taskIndex === -1) {
    throw new Error("Task not found");
  }

  tasks.splice(taskIndex, 1);

  return true;
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};