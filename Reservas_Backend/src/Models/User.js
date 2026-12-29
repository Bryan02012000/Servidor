const mongoose=require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema=new mongoose.Schema({
    name:{
        type: String,
        required: [true, 'El nombre es obligatorio'],
        trim:true,
        minLength:[3,'El nombre debe tener al menos 3 caracteres']
    },
    email:{
        type: String,
        required:[true,'El correo es obligatorio'],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minLength:6,        
    },
    role:{
        type:String,
        enum:['admin','user'],
        default:'user'
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
})

//Middleware para guardar
userSchema.pre('save', async function(next){
    if(!this.isModified("password")) {
        return (next);
    }
    try{
        this.password=await bcrypt.hash(this.password,10);

    }catch(err){
        next(err);
    }    
});

//Método para contrastar contreaseñas 
userSchema.methods.comparePassword=async function (candidatePassword){
    return bcrypt.compare(candidatePassword,this.password);
}

//Método para ocultar pass de la respuesta HTTP
userSchema.methods.toJSON=function(){
    const user=this.toObject();
    delete user.password;
    return user;
}

//Compilar y exportar el modelo ALFINAL
const UserRestaurant=mongoose.model('UserRestaurant',userSchema);
module.exports=UserRestaurant;