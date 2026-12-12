const { Task } = require('../models/Task');
const taskService = require('../models/TaskBST');
const { TaskModel } = require('../models/schemas');

// Hydrate in-memory BST from MongoDB on server startup
const hydrateBST = async () => {
  const docs = await TaskModel.find({});
  docs.forEach((doc) => {
    if (!taskService.findTask(doc.taskID)) {
      taskService.addTask(new Task(doc.taskID, doc.taskName, doc.taskDescription));
    }
  });
  console.log(`Hydrated ${docs.length} task(s) from MongoDB into TaskBST.`);
};

// GET: /api/tasks
const tasksList = (req, res) => {
  const tasks = taskService.getAllTasks();
  return res.status(200).json(tasks);
};

// GET: /api/tasks/:taskID
const tasksReadOne = (req, res) => {
  const task = taskService.findTask(req.params.taskID);
  if (!task) {
    return res.status(404).json({ message: 'Task ID not found' });
  }
  return res.status(200).json(task.toJSON());
};

// POST: /api/tasks (Protected)
const tasksAddOne = async (req, res) => {
  const { taskID, taskName, taskDescription } = req.body;
  try {
    const newTask = new Task(taskID, taskName, taskDescription);
    await TaskModel.create(newTask.toJSON());
    const savedTask = taskService.addTask(newTask);
    return res.status(201).json(savedTask.toJSON());
  } catch (err) {
    const status =
      err.code === 11000 || err.message === 'This Task ID already exists' ? 409 : 400;
    return res.status(status).json({ message: err.message });
  }
};

// PUT: /api/tasks/:taskID (Protected)
const tasksUpdateOne = async (req, res) => {
  const { taskName, taskDescription } = req.body;
  try {
    const updatedTask = taskService.updateTask(
      req.params.taskID,
      taskName,
      taskDescription
    );
    await TaskModel.findOneAndUpdate(
      { taskID: req.params.taskID },
      updatedTask.toJSON(),
      { runValidators: true }
    );
    return res.status(200).json(updatedTask.toJSON());
  } catch (err) {
    const status = err.message === 'task id invalid' ? 404 : 400;
    return res.status(status).json({ message: err.message });
  }
};

// DELETE: /api/tasks/:taskID (Protected)
const tasksDeleteOne = async (req, res) => {
  try {
    taskService.deleteTask(req.params.taskID);
    await TaskModel.findOneAndDelete({ taskID: req.params.taskID });
    return res.status(200).json({ message: 'Task deleted successfully' });
  } catch (err) {
    return res.status(404).json({ message: err.message });
  }
};

module.exports = {
  hydrateBST,
  tasksList,
  tasksReadOne,
  tasksAddOne,
  tasksUpdateOne,
  tasksDeleteOne,
};



