import express from 'express';
import { enhanceJD, enhanceSummary, uploadResume } from '../controllers/AIController.js';
import protect from '../middleware/authMiddleware.js'

const aiRouter = express.Router();

aiRouter.post('/enhance-pro-summary', protect, enhanceSummary)
aiRouter.post('/enhance-jd', protect, enhanceJD);
aiRouter.post('/upload-resume', protect, uploadResume)

export default aiRouter;