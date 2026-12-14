const mongoose=require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:[true,'El nombre es oblicagorio'],//Si viene vacío muestra el error
        unique:true,
        minLength:2,
        trim:true//Elimina automáticamente espacios al inicio y fin(eg " JUAN "-"JUAN")
    },
    email:{
        type:String,
        required:[true,'El correo es obligatorio'],
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:[true,'La contreaseña es obligatoria'],
        minLength:6
    },
    role:{
        type: String,
        enum:['admin','user'],
        default:'user'
    },
    createdAt:{
        type:Date,
        default:Date.now
    }
});

userSchema.pre('save',async function (next) {
    if (!this.isModified('password')) return next();

    try {
      // 10 salt rounds: genera una cadena aleatoria y aplica el algoritmo
      this.password = await bcrypt.hash(this.password, 10);
      next();
    } catch (error) {
      next(error);
    }
})

//Método para comparar contreaseñas en el login
userSchema.methods.comparePassword=async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
}

//Método para oculstar la contraseña de la respuesta HTTP
userSchema.methods.toJSON=function(){
    const user=this.toObject();
    delete user.password;
    return user;
};

const User=mongoose.model('User',userSchema);

module.exports=User;