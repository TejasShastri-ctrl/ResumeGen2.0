

// POST: /api/resume/create

import imagekit from "../configs/ImageKit.js";
import resume from "../models/Resume.js";

//file system
import fs from 'fs';

export const createResume = async (req, res) => {
    try {
        const userId = req.userId; //middleware check happens here. Do not forget that
        const { title } = req.body;

        const newResume = await resume.create({
            userId, title
        })

        return res.status(201).json({ message: 'Resume creation successful', resume: newResume })

    } catch (error) {
        res.status(400).json({ message: error.message })
    }
}



// POST:/api/resume/delete

export const deleteResume = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params; //!DESTRUCTURE FROM PARAMS

        await resume.findOneAndDelete({
            userId, _id: resumeId
        })

        return res.status(200).json({ message: 'resume deleted' })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }
}


export const getResumeById = async (req, res) => {
    try {
        const userId = req.userId;
        const { resumeId } = req.params;

        const currResume = resume.findOne({ userId, _id: resumeId });

        if (!currResume) {
            return res.status(404).json({ message: 'Resume not found' })
        }

        currResume.__v = undefined; //tf is V?
        currResume.createdAt = undefined;
        currResume.updatedAt = undefined;

        return res.status(200).json({ resume })
    } catch (error) {
        return res.status(400).json({ message: error.message })
    }

}



// get resume by id (public)
export const getPublicResumeById = async (req, res) => {
    try {
        const { resumeId } = req.params;
        const currRes = await resume.findOne({ public: true, _id: resumeId })

        if (!currRes) {
            return res.status(404).json({ message: 'public resume not found' })
        }

        return res.status(200).json({ resume })

    } catch (error) {
        return res.status(400).json({ message: error.message })
    }

}



// Updating a resume
// PUT: /api/resume/update
export const updateResume = async (req, res) => {
    try {
        const userId = req.userId; //!available using middleware
        const { resumeId, resumeData, removeBackground } = req.body;
        const image = req.file; //multer middleware functionality. Check its implementation out

        let resumeDataCopy = JSON.parse(JSON.stringify(resumeData));

        if (image) {

            const imageBufferData = fs.createReadStream(image.path);

            // gemini helped me with imagekit IDK what I did here
            const response = await imagekit.files.upload({
                file: imageBufferData,
                fileName: 'resume.jpg',
                folder: 'user-resumes',
                transformation: {
                    pre: 'w-300, h-300, fo-face, z-0.75' + (removeBackground ? ',e-bgremove' : '')
                }
            });

            resumeDataCopy.personal_info.image = response.url;
        }


        const newResume = await resume.findOneAndUpdate({ userId, _id: resumeId }, resumeDataCopy, { new: true }) //new field returns the new data

        return res.status(200).json({ message: 'Resume Updated', newResume });

    } catch (e) {
        return res.status(400).json({ message: error.message })

    }
}