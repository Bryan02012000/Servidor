const express=require('express');
const router=express.Router();
const Reservation=require('../Models/Reservation');
require('../Models/User');
const { route } = require('./users');


router.get('/', async(req,res)=>{
    const reservation=await Reservation.find().populate('user','name');
    res.status(200).json(reservation);
})

router.post('/', async(req,res)=>{
    try{
        const reservation=await Reservation.create(req.body);
        res.status(201).json(reservation);
    }catch(err){
        res.status(400).json({error:err.message});
    }
    
})

router.put('/:id', async(req,res)=>{
    const reservation=await Reservation.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(reservation)
})

router.delete('/:id', async(req,res)=>{
    await Reservation.findByIdAndDelete(req.params.id);
    res.json({message:"Reservación eliminada"})
})

module.exports=router;
