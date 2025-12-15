import mongoose from "mongoose";

const connectDB = async() => {
    try {
        mongoose.connection.on("Connected", () => {
            console.log("DB connected successfully");
        })
        let mongodbURI = process.env.MONGODB_URI;
        const projectName = 'resume-builder';

        if(!mongodbURI) {
            throw new error('DB environment variable not set')
        }
        if(mongodbURI.endsWith('/')) {
            mongodbURI = mongodbURI.slice(0, -1);
        }

        await mongoose.connect(`${mongodbURI}/${projectName}`)
        console.log('successful connection to DB')
    } catch(error) {
        console.log('DB connection error - ', error);
    }
}


export default connectDB;