const express=require('express');
const router=express.Router();
const User=require('../Models/User');
const {restrictTo} = require('../middleware/auth')


router.get('/', async(req,res)=>{
    const user=await User.find();
    res.status(200).json(user);
})

router.post('/', async(req,res)=>{
    try{
        const user=await User.create(req.body);
        res.status(201).json(user);


    }catch(err){
        res.status(400).json({error:err.message});
    }
})

router.put('/:id',async(req,res)=>{
    const user=await User.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(user)
})

router.delete('/:id', restrictTo('admin'),async(req,res)=>{
    await User.findByIdAndDelete(req.params.id);
    res.json({message:"Usuario eliminado"})
})

module.exports=router;
