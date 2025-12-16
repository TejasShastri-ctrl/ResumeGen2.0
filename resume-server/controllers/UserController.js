import User from "../models/User.js";
import resume from "../models/Resume.js";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const generateToken = (userId) => {
    const token = jwt.sign({userId}, process.env.JWT_SECRET, {expiresIn: '7d'});
    return token;
}

// POST : /api/users/register
export const registerUse = async(req, res) => {
    try {
        const {name, email, password} = req.body;

        if(!name || !email || !password) {
            return res.status(400).json({message: 'Missing required fields'})
        }

        const user = await User.findOne({email})
        if(user) {
            return res.status(400).json({message: 'User already exists'})
        }

        const hashedPass = await bcrypt.hash(password, 10);
        const newUser = await User.create ({
            name, email, password: hashedPass
        })

        // token generation and success message
        const token = generateToken(newUser._id);
        newUser.password = undefined; //because we are to send the user to frontend. This does not mutute the object

        return res.status(201).json({
            message: 'user created successfully, JWT token - ', token, user: newUser
        })

    } catch(error) {
        return res.status(400).json({ message: `register error ${error.message}`})
    }
}


// POST: /api/users/login
export const login = async(req, res) => {
    try {
        const {email, password} = req.body;

        if(!email || !password) {
            return res.status(400).json({message: 'missing fields'})
        }

        const user = await User.findOne({email});
        if(!user) {
            return res.status(400).json({message: "User not Fetched, perhaps Invalid email or password"})
        }

        //verify password
        if(!user.comparePassword(password)) {
            return res.status(400).json({message: "Invalid email or password"})
        }

        // success
        const token = generateToken(user._id);
        user.password = undefined;

        return res.status(200).json({message: "Login successful", token, user})

    } catch(e) {
        res.status(400).json({message: e.message})
    }
}


// GET: /api/users/data

//! middleware applied on the route. Go check it out
export const getUserById = async(req, res) => {
    try {
        const userId = req.userId;

        const user = await User.findById(userId);
        if(!user) {
            return res.status(404).json({message: "User not found"})
        }

        user.password = undefined;

        return res.status(200).json({user})

    } catch(e) {
        res.status(400).json({message: e.message})
    }
}



// GET: /api/users/resumes
export const getUserResumes = async(req, res) => {
    try {
        const userId = req.userId;

        const resumes = await resume.find({userId})
        return res.status(200).json({resumes})
    } catch(error) {
        res.status(400).json({message: e.message})
    }
}