const userModel = require ("../models/user.model");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs"); 


async function registerUser(req, res) {
    const {username, email, password, role = "user"} = req.body;

    const isUserAlreadyExists = await userModel.findOne({
        $or: [{email}, {username}]  
    });

    if(isUserAlreadyExists){
        return res.status(400).json({message: "User already exists"});
    }    

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username,
        email,
        password:hashedPassword,
        role
    })

    const accessToken = jwt.sign(
        {
            _id: user._id,
            email: user.email,
            username: user.username,
            role: user.role,
        },
        process.env.JWT_SECRET,
        // {expiresIn: process.env.JWT_EXPIRY}
    );

    res.cookie("token", accessToken);

     res.status(201).json({
        message: "User registered successfully", 
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
     });
}

async function loginUser(req, res) {    
    const {username, email, password} = req.body;

    const user = await userModel.findOne({
        $or: [{email}, {username}]
    });

    if(!user){
        return res.status(400).json({message: "User not found"});
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);

    if(!isPasswordValid){
        return res.status(400).json({message: "Invalid password"});
    }

    const accessToken = jwt.sign(
        {
            _id: user._id,
            email: user.email,
            username: user.username,
            role: user.role,
        },
        process.env.JWT_SECRET,
        // {expiresIn: process.env.JWT_EXPIRY}
    );

    res.cookie("token", accessToken);

     res.status(200).json({
        message: "User logged in successfully", 
        user: {
            id: user._id,
            username: user.username,
            email: user.email,
            role: user.role
        }
     });
}

module.exports = {registerUser, loginUser};