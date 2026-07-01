import { Router } from 'express';
import {
  getTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} from '../controllers/taskController.js';
import { validate } from '../middleware/validate.js';
import {
  createTaskSchema,
  updateTaskSchema,
  idParamSchema,
} from '../validators/taskSchemas.js';

const router = Router();

router
  .route('/')
  .get(getTasks)
  .post(validate(createTaskSchema, 'body'), createTask);

router
  .route('/:id')
  .get(validate(idParamSchema, 'params'), getTaskById)
  .put(
    validate(idParamSchema, 'params'),
    validate(updateTaskSchema, 'body'),
    updateTask
  )
  .delete(validate(idParamSchema, 'params'), deleteTask);

export default router;
