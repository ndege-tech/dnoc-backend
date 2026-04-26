const User = require ("../models/User");
const bcrypt = require("bcrypt");
const jwt = require ("jsonwebtoken");
const user = require("../models/User");

/////////////////////////////
// REGISTER USER (MANAGER ONLY)
//////////////////////////////

exports.registerUser = async (req, res) => {

    try{
        const { name, workId, email, password, role, region, district } = req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
        return res.status(400).json({ message: "User already exists" });
        }

        const hashedPassword = await bcrypt.hash(password,10);

        //CREATE NEW USER

        const user = new User({
            name,
            workId,
            email,
            password: hashedPassword,
            role,
            region,
            district
        });

        await user.save();

        res.status(201).json({ message: "User Created Successfully"});

    }   catch (error) {
            res.status(500).json({ error: error.message});
        }
};

//////////////////////////////
// LOGIN USER
//////////////////////////////

exports.loginUser = async (req, res) => {
    try {

        const { email, password } = req.body;

        //FIND USER
        const user = await User.findOne({ email});

        if (!user) {
            return res.status(400).json({message: "User Not Found"});

        }

        //CHECK PASSWORD
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid Credentials"});

        }

        //CREATE TOKEN

        const token = jwt.sign(
            {id:user._id, role: user.role},
            "dnoc_secret_key",
            { expiresIn: "1d"}
        );

        res.json({
            message: "Login Successful",
            token,
            user
        });

    }   catch (error) {
        res.status(500).json({ error: error.message});
    }
};