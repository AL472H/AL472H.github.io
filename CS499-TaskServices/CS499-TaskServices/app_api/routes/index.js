const express = require('express');
const router = express.Router();
const ctrlTasks = require('../controllers/tasks');
const ctrlAuth = require('../controllers/auth');
const { requireAuth } = require('../middleware/auth');
const {
  validateCreatePayload,
  validateUpdatePayload,
} = require('../middleware/validateTask');

router.post('/register', ctrlAuth.register);
router.post('/login', ctrlAuth.login);

router
  .route('/tasks')
  .get(ctrlTasks.tasksList)
  .post(requireAuth, validateCreatePayload, ctrlTasks.tasksAddOne);

router
  .route('/tasks/:taskID')
  .get(ctrlTasks.tasksReadOne)
  .put(requireAuth, validateUpdatePayload, ctrlTasks.tasksUpdateOne)
  .delete(requireAuth, ctrlTasks.tasksDeleteOne);

module.exports = router;



