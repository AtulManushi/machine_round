const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
    const {name, email, password} = req.body;
    const user = User.findOne({email})
    if(user){
        res.status(400).json({message  : "Email is already taken"})
    }
    const hash = await bcrypt.hash(password, 10);

    await User.create({
        name,
        email,
        password:hash
    })
    res.status(201).json({message: "user create successfully"})
}

const login = async (req, res) => {
    const {email, password} = req.body;
    const user = await User.findOne({email});
    if(!user){
        return res.status(404).json({message:"Invalid credentials"})
    }
    const ok = await bcrypt.compare(password, user.password);
    if(!ok){
        return res.status(404).json({message:"Invalid credentials"})
    }
    const token = jwt.sign({id: user._id}, process.env.JWT_SECRET)
    res.json({token});
}

module.exports = {signup, login}