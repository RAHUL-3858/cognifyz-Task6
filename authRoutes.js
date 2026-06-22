const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

// REGISTER

router.post("/register", async(req,res)=>{

try{

const {username,email,password} = req.body;

const salt = await bcrypt.genSalt(10);

const hashedPassword = await bcrypt.hash(password,salt);

const user = new User({

username,
email,
password:hashedPassword

});

await user.save();

res.json({
message:"User registered successfully"
});

}

catch(error){

res.status(500).json(error);

}

});

router.get("/register", (req, res) => {
    res.send("Register API is working");
});

router.get("/login", (req, res) => {
    res.send("Login API is working");
});


// LOGIN

router.post("/login", async(req,res)=>{

try{

const {email,password} = req.body;

const user = await User.findOne({email});

if(!user){

return res.status(400).json({
message:"User not found"
});

}

const validPassword = await bcrypt.compare(
password,
user.password
);

if(!validPassword){

return res.status(400).json({
message:"Wrong password"
});

}

const token = jwt.sign(

{id:user._id},

process.env.JWT_SECRET

);

res.json({

token

});

}

catch(error){

res.status(500).json(error);

}

});

module.exports = router;