const express = require('express');
const jwt = require('jsonwebtoken');
const User=require('../Models/User');
const router=express.Router();

function generateToken(userId){
    return jwt.sign(
        {userId},
        process.env.JWT_SECRET,
        {expiresIn: process.env.JWT_EXPIRES_IN}
    )
};

//endpoint de registro
router.post('/register',async(req,res,next)=>{
    try{
        const {name, password,email} = req.body;//extraemos name, password e email de cuerpo de la petición
        const user = await User.create({name,email,password}); //guardamos en user name, email, password
        const token=generateToken(user._id);
        res.status(200).json({token,user});
    }catch(err){
        next(err);
    }
})

//endpoint de inicio de sesión
router.post('/login',async(req,res,next)=>{
    try{
        const {email,password}=req.body;
        const user = await User.findOne({email}).select('+password');

        if(!user){
            return res.status(401).json({error:'Credenciales inválidas'});
        }

        const isValid=await user.comparePassword(password);
        if(!isValid){
            return res.status(401).json({error:'Credenciales inválidas'});
        }

        const token=generateToken(user._id);
        res.json({token,user});

    }catch(erro){
        next(erro);
    }
})

module.exports=router;

