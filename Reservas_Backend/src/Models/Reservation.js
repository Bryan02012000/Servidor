const mongoose=require('mongoose');
const reservationSchema=new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:'UserRestaurant'
    },
    date:{
        type:Date,
        required:true
    },
    notes:{
        type:String,
        trim:true
    },
    status:{
        type:String,
        enum:['pendiente','confirmada','cancelada'],
        default:'pendiente'
    }
})

const Reservation=mongoose.model('Reservation',reservationSchema);
module.exports=Reservation;