const express=require('express');
const router=express.Router();
const Order=require('../Models/Order');
require('../Models/User');
require('../Models/Product');


router.get('/', async(req,res)=>{
    try{
        const order=await Order.find()
        .populate('user','name')//campo user en Order...user es el campo de Order, pero Order tiene como referencia userReservation
        //que es el esquema de User, ahí está el nombre
        .populate('items.product', 'name price');//Campo product dentro del arreglo items...Va a product y ahí tiene nombre y precio
        res.status(200).json(order);
    }catch(err){
        res.status(500).json({ error: err.message });
    }
    
})

router.post('/', async (req, res) => {
  try {
    const order = await Order.create(req.body);
    await order.populate([
      { path: 'user', select: 'name' },
      { path: 'items.product', select: 'name price' },
    ]);
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

/*
router.put('/:id', async(req,res)=>{
    const reservation=await Reservation.findByIdAndUpdate(req.params.id,req.body,{new:true});
    res.json(reservation)
})
*/
router.delete('/:id', async(req,res)=>{
  try {
  await Reservation.findByIdAndDelete(req.params.id);
  res.json({message:"Reservación eliminada"})
}catch(err){
  res.status(500).json({ error: err.message });
}
})

module.exports=router;
