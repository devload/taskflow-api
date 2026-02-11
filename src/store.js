import crypto from 'node:crypto';

const users = new Map();
const tasks = new Map();

// Seed default admin user
const adminId = crypto.randomUUID();
users.set('admin@taskflow.dev', {
  id: adminId,
  email: 'admin@taskflow.dev',
  password: 'admin123',
  name: 'Admin',
  role: 'admin',
});

// Seed sample tasks
const sampleTasks = [
  {
    id: crypto.randomUUID(),
    title: 'Set up project infrastructure',
    description: 'Initialize the monorepo with shared packages, API, and web client.',
    status: 'done',
    priority: 'high',
    assignee: adminId,
    createdBy: adminId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    labels: ['setup', 'infra'],
  },
  {
    id: crypto.randomUUID(),
    title: 'Implement user authentication',
    description: 'Add JWT-based login and registration endpoints.',
    status: 'in-progress',
    priority: 'high',
    assignee: adminId,
    createdBy: adminId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    labels: ['auth', 'backend'],
  },
  {
    id: crypto.randomUUID(),
    title: 'Design task board UI',
    description: 'Create the Kanban-style task board with drag and drop support.',
    status: 'todo',
    priority: 'medium',
    assignee: null,
    createdBy: adminId,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    labels: ['frontend', 'ui'],
  },
];

for (const task of sampleTasks) {
  tasks.set(task.id, task);
}

export function getUser(email) {
  return users.get(email) || null;
}

export function createUser({ email, password, name, role = 'member' }) {
  if (users.has(email)) {
    return null;
  }
  const user = {
    id: crypto.randomUUID(),
    email,
    password,
    name,
    role,
  };
  users.set(email, user);
  return user;
}

export function getAllTasks() {
  return Array.from(tasks.values());
}

export function getTask(id) {
  return tasks.get(id) || null;
}

export function createTask(data) {
  const task = {
    id: crypto.randomUUID(),
    title: data.title,
    description: data.description || '',
    status: data.status || 'todo',
    priority: data.priority || 'medium',
    assignee: data.assignee || null,
    createdBy: data.createdBy,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    labels: data.labels || [],
  };
  tasks.set(task.id, task);
  return task;
}

export function updateTask(id, data) {
  const task = tasks.get(id);
  if (!task) return null;
  const updated = {
    ...task,
    ...data,
    id: task.id,
    createdBy: task.createdBy,
    createdAt: task.createdAt,
    updatedAt: new Date().toISOString(),
  };
  tasks.set(id, updated);
  return updated;
}

export function deleteTask(id) {
  if (!tasks.has(id)) return false;
  tasks.delete(id);
  return true;
}
