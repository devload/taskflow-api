import { hasPermission } from 'taskflow-shared/roles';

export function requirePermission(action) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ error: 'Authentication required' });
    }
    if (!hasPermission(req.user.role, action)) {
      return res.status(403).json({ error: 'Insufficient permissions' });
    }
    next();
  };
}
