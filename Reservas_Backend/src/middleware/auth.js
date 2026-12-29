const jwt = require('jsonwebtoken');
const User= require('../Models/User');

async function protect(req,res,next) {
    try{
        const authHeader=req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).json({error:'No autorizado'})
        }
        const token=authHeader.split(' ')[1];
        const decoded=jwt.verify(token,process.env.JWT_SECRET);//verifica que el token sea auténtico
        //verifica que el usuario esté en la bbdd
        const user = await User.findById(decoded.userId);
        if(!user){
            return res.status(401).json({error:'Usuario no encontrado'});
        }

        req.user=user;

        next();


    }catch(err){
        res.status(401).json({error:'Token inválido'});
    }
    
}

function restrictTo(...roles){
    return(req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                error:"No tienes permisos para esta acción"
            });
        }
        next();
    }
}

module.exports={protect,restrictTo};