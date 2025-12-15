import express from 'express'
import { getUserById, login, registerUse } from '../controllers/UserController.js';
import protect from '../middleware/authMiddleware.js';

const userRouter = express.Router();

userRouter.post('/register', registerUse);
userRouter.post('/login', login);

// PAY ATTENTION TO THIS ONE
userRouter.get('/data', protect, getUserById);

export default userRouter;