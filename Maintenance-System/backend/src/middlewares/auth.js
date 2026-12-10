import { authAdmin } from '../config/firebaseAdmin.js';
import { AppError } from '../errors/AppError.js';

export async function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) return res.status(401).json({ code: 'UNAUTHENTICATED' });

  try {
    req.user = await authAdmin.verifyIdToken(token);
    next();
  } catch (err) {
    res.status(401).json({ code: 'INVALID_TOKEN' });
  }
}

export function blockTechnicians(req, res, next) {
  if (req.user.role === 'technician') {
    return next(new AppError('Acesso negado para técnicos', {
      statusCode: 403,
      code: 'ACCESS_DENIED',
    }));
  }
  next();
}