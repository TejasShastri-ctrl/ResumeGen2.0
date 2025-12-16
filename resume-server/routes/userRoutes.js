import express from 'express'
import { getUserById, getUserResumes, login, registerUse } from '../controllers/UserController.js';
import protect from '../middleware/authMiddleware.js';

const userRouter = express.Router();

userRouter.post('/register', registerUse);
userRouter.post('/login', login);

// PAY ATTENTION TO THIS ONE - protection
userRouter.get('/data', protect, getUserById);

userRouter.get('/resumes', protect, getUserResumes);

export default userRouter;