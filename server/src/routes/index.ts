/**
 * Node modules
 */
import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) => {
  res.json({
    message: 'Server is running',
    status: 'OK',
    timestamp: new Date().toISOString(),
  });
});

router.get('/info', (req, res) => {
  res.send('<h1>/info 페이지입니다.</h1>');
});