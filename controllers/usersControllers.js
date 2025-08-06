const User = require('../models/usersModel')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

exports.register = async(req,res)=>{
    const{username, password, email} = req.body
    try{
        const user = await User.findOne({$or: [{email}, {username}]})
        if(user) res.status(200).json({message: "Cet email ou nom d'utilisateur existe déjà"})
        const newUser = new User({username, email, password})
        await newUser.save()

        const token=jwt.sign(
            {
                id: newUser._id,
                username: newUser.username
            },
            process.env.JWT_SECRET,
            {expiresIn: '2h'}           
        )
        res.status(201).json({
            message: "Utilisateur crée avec succès",
            user:{
                id: newUser._id,
                username: newUser.username,
                email: newUser.email
            },
            token
        })
    }catch(err){
        res.status(500).json({message: err.message})
    }
}

exports.login = async(req,res)=>{
    const {username, password}=req.body
    try{
        const user= await User.findOne({username})
        if(!user) return res.status(401).json({message: "Ce nom d'utilisateur n'existe pas"})
        const isMatch=await bcrypt.compare(password, user.password)
    if(!isMatch) return res.status(403).json({message: "Mot de passe invalide"})
    const token=jwt.sign(
        {
            id: user.id, username: user.username
        },
        process.env.JWT_SECRET,
        {expiresIn: '2h'}
)
res.json({token})
    }catch(err){
        res.status(500).json({message: err.message})
    }
}