import {useNavigate} from 'react-router-dom';
import OrderList from '../components/OrderList';
import { logout } from '../api/auth';

function OrderPage(){
    const navigate = useNavigate();

    async function handleLogout() {
        await logout();
        navigate('/login');
    }

    return (
        <div>
            <h2>Mis Reservas</h2>
            <OrderList />
            <button onClick={handleLogout}>Cerrar sesión</button>
        </div>
    );
}

export default OrderPage;