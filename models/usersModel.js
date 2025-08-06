const mongoose = require('mongoose')
const bcrypt = require('bcrypt')

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [true, "Le nom d'utilisateur est requis"],
        unique: true,
        trim: true,
        minlength: [3, "Le nom d'utilisateur doit contenir au moins 3 caractères"],
        maxlength:[30, "Le nom d'utilisateur ne doit pas dépasser 30 caractères"],
        match: [/^[a-zA-Z0-9_]+$/, "Le nom d'utilisateur ne peut contenir que des chiffres, des lettres et underscore"]
    },
    email: {
        type: String,
        required: [true, "L'email est obligatoire"],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,6})+$/, "Veuillez entrer un email valide"]
    },
    password: {
        type: String,
        required: [true, "Le mot de passe est obligatoire"],
        minlength:[6, "Le mot de passe doit contenir au moins 6 caractères"]
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    updatedAt: {
        type: Date,
        default: Date.now
    }
})

userSchema.pre('save', async function (next){
    this.updatedAt=Date.now()

    if(!this.isModified('password')) return next()

    try{
        const salt= await bcrypt.genSalt(parseInt(12))
        this.password = await bcrypt.hash(this.password, salt)
        next()
    }catch(err){
        next(err)
    }
})

module.exports = mongoose.model("User", userSchema)