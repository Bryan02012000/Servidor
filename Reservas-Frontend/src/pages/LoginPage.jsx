import {useState} from 'react';
import {useNavigate, Link} from 'react-router-dom';
import {login} from '../api/auth';

function LoginPage(){
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    async function handleSubmit(e) {
        e.preventDefault();
        setError('');
        try {
            const data = await login( email, password );
            if (data.user.role==='admin') {
                navigate('/products');
            } else {
                navigate('/orders');
            }
        } catch (error) {
            setError('Error al iniciar sesión');
        }
    };

    return(
        <div>
            <h2>Iniciar sesión</h2>
            {error && <p style={{ color: 'red' }}>{error}</p>}
            <form onSubmit={handleSubmit}>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required/>
                <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Contreaseña" required/>

                <button type="submit">Iniciar sesión</button>
            </form>

            <p>¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>


        </div>
    )
}

export default LoginPage;