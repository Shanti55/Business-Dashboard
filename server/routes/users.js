import express from 'express';
import { getUsers } from '../controllers/usersController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();
router.get('/', protect, getUsers);

export default router;
