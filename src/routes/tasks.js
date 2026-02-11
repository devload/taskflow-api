import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { requirePermission } from '../middleware/rbac.js';
import { getAllTasks, getTask, createTask, updateTask, deleteTask } from '../store.js';
import { validateTask, canTransition } from 'taskflow-shared/validation';

const router = Router();

router.use(authenticate);

router.get('/', requirePermission('read'), (req, res) => {
  let tasks = getAllTasks();
  const { status, priority, assignee } = req.query;

  if (status) {
    tasks = tasks.filter((t) => t.status === status);
  }
  if (priority) {
    tasks = tasks.filter((t) => t.priority === priority);
  }
  if (assignee) {
    tasks = tasks.filter((t) => t.assignee === assignee);
  }

  res.json(tasks);
});

router.get('/:id', requirePermission('read'), (req, res) => {
  const task = getTask(req.params.id);
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.json(task);
});

router.post('/', requirePermission('create'), (req, res) => {
  const errors = validateTask(req.body);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const task = createTask({ ...req.body, createdBy: req.user.id });
  res.status(201).json(task);
});

router.put('/:id', requirePermission('update'), (req, res) => {
  const existing = getTask(req.params.id);
  if (!existing) {
    return res.status(404).json({ error: 'Task not found' });
  }

  if (req.body.status && req.body.status !== existing.status) {
    if (!canTransition(existing.status, req.body.status)) {
      return res.status(400).json({
        error: `Invalid status transition from '${existing.status}' to '${req.body.status}'`,
      });
    }
  }

  const merged = { ...existing, ...req.body };
  const errors = validateTask(merged);
  if (errors.length > 0) {
    return res.status(400).json({ error: 'Validation failed', details: errors });
  }

  const updated = updateTask(req.params.id, req.body);
  res.json(updated);
});

router.delete('/:id', requirePermission('delete'), (req, res) => {
  const deleted = deleteTask(req.params.id);
  if (!deleted) {
    return res.status(404).json({ error: 'Task not found' });
  }
  res.status(204).end();
});

export default router;
