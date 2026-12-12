const { TASK_CONSTRAINTS } = require('../models/Task');

const validateCreatePayload = (req, res, next) => {
  const { taskID, taskName, taskDescription } = req.body;

  if (!taskID || !taskName || !taskDescription) {
    return res.status(400).json({
      message: `All fields (taskID <= ${TASK_CONSTRAINTS.ID_MAX_LENGTH}, taskName <= ${TASK_CONSTRAINTS.NAME_MAX_LENGTH}, taskDescription <= ${TASK_CONSTRAINTS.DESC_MAX_LENGTH}) are required.`,
    });
  }
  next();
};

const validateUpdatePayload = (req, res, next) => {
  const { taskName, taskDescription } = req.body;

  if (taskName === undefined && taskDescription === undefined) {
    return res.status(400).json({
      message: 'At least taskName or taskDescription must be provided for update.',
    });
  }
  next();
};

module.exports = { validateCreatePayload, validateUpdatePayload };


