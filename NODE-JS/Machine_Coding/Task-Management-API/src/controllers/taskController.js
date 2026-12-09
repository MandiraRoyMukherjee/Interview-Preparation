const taskService = require("../services/taskService");

const {
  successResponse,
  errorResponse,
} = require("../utils/response");


const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.user.id;
    const task = await taskService.createTask({ title, description }, userId);

    return successResponse(res, task, "Task created successfully");
  } catch (error) {
    return errorResponse(res, error.message, 400);
  }
};

  const getTasks = (req, res) => {
  try {
    const result = taskService.getTasks(req.user.id);

    return successResponse(res, result);
  } catch (error) {
    return errorResponse(res, error.message);
  }
};

const updateTask = (req, res) => {
  try {
    const result = taskService.updateTask(

        req.params.id,
        req.body,
        req.user.id
    );
    return successResponse(
      res,
      result,
      "Task updated successfully"
    );
  } catch (error) {
    return errorResponse(res, error.message);
  }
};


const deleteTask = (req, res) => {
  try {
    taskService.deleteTask(
      req.params.id,
      req.user.id
    );

    return successResponse(
      res,
      null,
      "Task deleted successfully"
    );
  } catch (error) {
    return errorResponse(res, error.message, 404);
  }
};

module.exports = {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
};