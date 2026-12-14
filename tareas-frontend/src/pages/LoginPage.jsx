import { useState } from "react";//Guarda en memoria lo que el usuario va tecleando
import { useNavigate, Link } from "react-router-dom"; //use Navigate Para cambiar de páginas por código tras hacer login
//Link funciona como una etiqueta <a>
import { login } from "../api/auth"; //función del paso 1

function LoginPage(){
    const [email,setEmail] = useState(''); //variable reactiva, cada que cambia con setEmail, React actualiza la pantalla
    const [password, setPassword]= useState('');//variable reactiva, cada que cambia con setPassword, React actualiza la pantalla
    const [error, setError]=useState('');//variable reactiva, cada que cambia con setError, React actualiza la pantalla
    const navigate = useNavigate();//Crea la función que usaremos para redirigir al usuario una vez auténticado

    async function handleSubmit(e) { 
        e.preventDefault();//frena el comportamiento típico de html que recarga la página al enviar el formulario
        setError('');//limpia cualeuir mensaje de error que hubiera quedado de un intento fallito anterior
        try{
            await login(email, password);//llama a auth.js, manda los datos a express y espera la respuesta. Aquí estos datos se llevan
            //a la función login de auth.js, luego ahí se hace un fetch con los headers y el body que tiene el email y el password
            //esos datos se envían a express y busca el correo en la bbdd User.findOne({email}), si todo sale bien, responde con un 200 
            // express y se guarda el token en localStorage, sino, con un 400 eexpress y manda un error
            navigate('/');//Cómo el token se guarda correctamente, mueve al usuario a la ruta principal
        }catch(err){
            setError(err.message)
        }
    }

    return(
        <div>
            <h2>Iniciar sesión</h2>
            {error && <p style={{color: 'red'}}>{error}</p>} 
            {/*Renderizado condicional, si error tiene texto, muestra el párrafo rojo
            si está vacío, no muestra nada*/}

            <form onSubmit={handleSubmit}>
                <input
                type='email'
                placeholder="Correo electrónico"
                value={email}
                onChange={(e)=>setEmail(e.target.value)} //input controlado. Cada tecla que presiona el usuario
                //actualiza el estado de email en tiempo real para que siempre esté listo al presionar enter
                required
                />
                <input
                type='password'
                placeholder="Contraseña"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                required
                />

                <button type="submit">Entrar</button>
            </form>

            <p>
                ¿No tienes cuenta? <Link to="/register">Registrate aquí</Link> {/*//Permite saltar al formulario de registro si el usuario aún no tiene cuenta.*/}
            </p>

        </div>
    )
}

export default LoginPage;