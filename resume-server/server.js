import express from "express";
import cors from "cors";

import "dotenv/config"
import connectDB from "./configs/db.js"; //filename extension is important
import userRouter from "./routes/userRoutes.js";
import resumeRouter from "./routes/resumeRoutes.js";
import aiRouter from "./routes/aiRoutes.js";

const app = express();
const PORT = process.env.PORT || 3000;


await connectDB();

app.use(express.json())
app.use(cors())

app.get('/', (req, res) => res.send("Server is live")) //this function gets executed whenenver the url is reached
app.use('/api/users', userRouter)

app.use('/api/resumes', resumeRouter)

app.use('/api/ai', aiRouter)

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})