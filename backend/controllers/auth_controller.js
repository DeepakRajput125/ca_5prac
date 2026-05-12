const user = require('../models/user')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

const registerUser = async(req , res) => {
    try{
    const {name , email , password} = req.body

    const userExist =  await user.findOne({email})

    if(userExist){
        return res.status(400).json({message : 'User already exist'})
    }

    const salt = await bcrypt.hash(password , 10)

    const newUser = new user({
        name,
        email,
        password: salt
    })

    await newUser.save()

    res.status(201).json({
        message: 'user registered',
        user: newUser
    })
} catch(err){
    res.status(500).json({message : err.message})
}
}

const loginUser = async(req, res) => {
    const {email , password} = req.body

    const userExist = await user.findOne({email})

    if (!userExist){
        res.status(400).json({message : 'User does not exist'})
    }

    const isMatch = await bcrypt.compare(password , userExist.password)

    if(!isMatch){
        res.status(400).json({message : 'Invalid credentials'})
    }

    const token = jwt.sign(
        {id : userExist._id},
        process.env.MY_SECRETE_KEY,
        {expiresIn : '1d'}
    )

    res.status(200).json({message : 'Login successful' , token})
}

module.exports = {
    registerUser,
    loginUser
}