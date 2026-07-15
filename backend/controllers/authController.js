const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const pool = require("../config/db");
const userModel = require("../models/userModel");

const register = async (req, res) => {

    try {

        const { name, email, password } = req.body;

        // Check if email already exists
       const existingUser = await userModel.findUserByEmail(email);

if (existingUser) {
    return res.status(400).json({
        message: "Email already exists"
    });
}

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Insert into database
        const user = await userModel.createUser(
    name,
    email,
    hashedPassword
);

res.status(201).json({
    message: "User Registered Successfully",
    user
});

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: error.message
        });

    }

};

// LOGIN
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        // Find user by email
        const user = await userModel.findUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                message: "User Not Found"
            });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid Password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            {
                id: user.id,
                email: user.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.status(200).json({
            message: "Login Successful",
            token
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};
//LOGOUT
const logout = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Logged out successfully"
    });
};
module.exports = {
    register,
    login,
    logout
};