const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.register = async (req,res) => {
    try {
        const {name,email,passward} = req.body;

        const existingUser = await User.findOne({email});
        if(existingUser) {
            return res.status(400).json({message : "User alreasy exists!"});
        }

        const hashedPassward = await bcrypt.hash(passward,10);

        const user = await User.create ({
            name : name,
            email : email,
            passward : hashedPassward
        });

        res.status(201).json({
            message : "User sucessfully registered :)))"
        });
    } catch(err) {
        res.status(500).json({message: "Server Down :(("});
    }
};

exports.login = async (req,res) => {
    try {
        const {email,passward} = req.body;

        const user = await User.findOne({email});

        if(!user) {
            return res.status(400).json({message : "user does not exist, please register first "});
        }

        const isMatch = await bcrypt.compare(passward,user.passward);

        if(!isMatch) {
            return res.status(400).json({message: "passward is inncorrect,pls try again"});
        }

        const token = jwt.sign(
            {id : user._id},
            "SECRET_KEY",
            {expiresIn : "1d"}
        );

            res.json({
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            }
            });
    } catch (err) {
        res.status(500).json({ message: "Server error" });
    }
}