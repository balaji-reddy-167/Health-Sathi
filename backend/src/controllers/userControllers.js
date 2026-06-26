const User = require("../models/User");

exports.getDoctors = async (req,res) => {
    try {
        const doctors = await User.find({role : "doctor"})
        .select("-passward");

        res.json(doctors);
    } catch(err) {
        res.status(500).json({message : error.message});
    }
};

exports.getAllUsers = async (req,res) => {
    try {
        const users = await User.find().select("-passward");
        res.json(users);
    } catch(error) {
        res.status(500).json({message : error.message});
    }
}