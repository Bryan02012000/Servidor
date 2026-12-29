const express=require('express');
const router=express.Router();
const Product=require('../Models/Product');
require('../Models/User');
const {restrictTo} = require('../middleware/auth')


router.get('/', async(req,res)=>{
    try{
        const product=await Product.find()
        res.status(200).json(product);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
    
})

router.post('/', restrictTo('admin'), async(req,res)=>{
    try{
        const product=await Product.create(req.body);
        res.status(201).json(product);
    }catch(err){
        res.status(400).json({error:err.message});
    }
    
})


router.put('/:id',restrictTo('admin'), async(req,res)=>{
    const product=await Product.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(product)
})

router.delete('/:id',restrictTo('admin'), async(req,res)=>{
    await Product.findByIdAndDelete(req.params.id);
    res.json({message:"Producto eliminada"})
})

module.exports=router;
