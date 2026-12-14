const jwt=require('jsonwebtoken');
const User = require('../Models/User');

async function protect(req, res, next) {
    try{
        const authHeader = req.headers.authorization;
        if(!authHeader || !authHeader.startsWith('Bearer ')){
            return res.status(401).json({error: 'No autorizado'});
        }
        const token = authHeader.split(' ')[1];
            // 2. Verificar firma y fecha de expiración del token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Buscar el usuario en MongoDB y adjuntarlo a la petición (req)
        const user = await User.findById(decoded.userId);
        if (!user) {
          return res.status(401).json({ error: 'Usuario no encontrado' });
        }

        req.user = user; // Queda disponible en todos los controladores siguientes
        next();
        

    }catch(err){
        res.status(401).json({error: 'token inválido'})
    }
}

function restrictTo(...roles){
    return (req,res,next)=>{
        if(!roles.includes(req.user.role)){
            return res.status(403).json({
                error:"No tienes permisos para esta acción"
            });
        }
        next();
    }
}
module.exports = {protect, restrictTo};