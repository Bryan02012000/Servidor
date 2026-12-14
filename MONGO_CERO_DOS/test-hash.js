require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/Models/User'); 

async function probarBcrypt() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('1. Conectado a MongoDB.');

    // Limpia usuarios de prueba anteriores con este correo
    await User.deleteOne({ email: 'prueba@test.com' });

    // Instancia el usuario con una contraseña en texto plano
    const usuario = new User({
      name: 'Dev Tester',
      email: 'prueba@test.com',
      password: 'passwordSeguro123'
    });
    
    // Guardar dispara el hook pre('save')
    await usuario.save();
    console.log('2. Usuario guardado exitosamente.');

    // Verifica que toJSON oculte la contraseña
    console.log('3. Salida toJSON (debe ocultar el password):', usuario.toJSON());

    // Consulta el documento crudo en MongoDB para inspeccionar el hash real
    const usuarioEnDb = await User.findOne({ email: 'prueba@test.com' });
    console.log('4. Hash almacenado en DB:', usuarioEnDb.password);

    // Valida las comparaciones con comparePassword
    const coincide = await usuarioEnDb.comparePassword('passwordSeguro123');
    const noCoincide = await usuarioEnDb.comparePassword('passwordIncorrecto');

    console.log('5. ¿Contraseña correcta coincide?:', coincide);      // Debe ser true
    console.log('6. ¿Contraseña incorrecta coincide?:', noCoincide);  // Debe ser false

    // Limpieza y cierre
    await User.deleteOne({ email: 'prueba@test.com' });
    await mongoose.disconnect();
    console.log('7. Prueba finalizada y base de datos limpia.');
  } catch (err) {
    console.error('Error en la prueba:', err);
    await mongoose.disconnect();
  }
}

probarBcrypt();