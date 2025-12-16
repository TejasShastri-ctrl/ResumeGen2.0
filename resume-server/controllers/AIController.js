import ai from "../configs/ai.js";
import resume from "../models/Resume.js";


// POST: /api/ai/enhance-pro-summary
export const enhanceSummary = async(req, res) => {
    try {

        const {userContent} = req.body;

        if(!userContent) {
            return res.status(400).json({message: "Usercontent not found maybe/missing required fields"})
        }

        const response = await ai.chat.completions.create({
            model: process.env.MODEL,
            messages : [
                {role: "system", content: "You are an expert in resume writing. Your task is to enhance the provided summary of a resume. The summary should be 1-2 sentences long, highlighting key skills, experience and career objectives. Make it ATS-friendly. Only return text and nothing else."},
                {role: "user", content: userContent}
            ]
        })

        const enhanced = response.choices[0].message.content;

        return res.status(200).json({enhanced})
        
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
}

// POST: /api/ai/ehnace-JD
export const enhanceJD = async(req, res) => {
    try {

        const {userContent} = req.body;

        if(!userContent) {
            return res.status(400).json({message: "Usercontent not found maybe/missing required fields"})
        }

        const response = await ai.chat.completions.create({
            model: process.env.MODEL,
            messages : [
                {role: "system", content: "You are an expert in resume writing. Your task is to enhance the provided job description of a resume. The summary should be 1-2 sentences long, highlighting key skills, experience and achievements. Make it ATS-friendly. Only return text and nothing else."},
                {role: "user", content: userContent}
            ]
        })

        const enhanced = response.choices[0].message.content;

        return res.status(200).json({enhanced})
        
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
}


// POST : /api/ai/upload-resume

export const uploadResume = async(req, res) => {
    try {

        const {resumeText, title} = req.body;
        const userId = req.userId;

        if(!resumeText) {
            return res.status(400).json({message: 'missing required fields'});
        }

        const systemPrompt = "You are an expert AI agent to extract data from provided resume";
        const userPrompt = `extract data from this resume: ${resumeText}.
        Provide data in the following JSON format with no additional text before or after:
        {
        
            skills: [{ type: String }],
        
            personal_info: {
                image: { type: String, default: '' },
                full_name: { type: String, default: '' },
                firstName: { type: String, default: '' },
                lastName: { type: String, default: '' }, 
                headline: { type: String, default: '' },
                email: { type: String, default: '' },
                phone: { type: String, default: '' },
                location: { type: String, default: '' },
                address: { type: String, default: '' },
                linkedin: { type: String, default: '' },
                github: { type: String, default: '' },
                website: { type: String, default: '' },
                summary: { type: String, default: '' }
            },
        
            experience: [
                {
                    company: { type: String, default: '' },
                    position: { type: String, default: '' },
                    location: { type: String, default: '' },
                    start_date: { type: String, default: '' },
                    end_date: { type: String, default: '' },
                    description: { type: String, default: '' },
                    highlights: [{ type: String }],
                    is_current: { type: Boolean, default: false }
                }
            ],
        
            project: [
                {
                    name: { type: String, default: '' },
                    description: { type: String, default: '' },
                    link: { type: String, default: '' },
                    tech: [{ type: String }]
                }
            ],
        
            education: [
                {
                    institution: { type: String, default: '' },
                    degree: { type: String, default: '' },
                    field: { type: String, default: '' },
                    start_date: { type: String, default: '' },
                    end_date: { type: String, default: '' },
                    graduation_date: { type: String, default: '' },
                    gpa: { type: String, default: '' },
                    description: { type: String, default: '' },
                    is_current: { type: Boolean, default: false }
                }
            ]
        }
        
        `;

        const response = await ai.chat.completions.create({
            model: process.env.MODEL,
            messages : [
                {role: "system", content: systemPrompt},
                {role: "user", content: userPrompt}
            ],
            response_format: {type: 'json_object'}  //! ////
        })

        const enhanced = response.choices[0].message.content;
        const parsedData = JSON.parse(enhanced);
        const newResume = await resume.create({
            userId, title, ...parsedData //! Enumarate and provide object's fields
        })

        return res.json({resumeId: newResume._id});
        
    } catch (error) {
        return res.status(400).json({message: error.message});
    }
}