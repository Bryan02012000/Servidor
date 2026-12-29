import {useState, useEffect} from 'react';
import axios from 'axios';
import OrderItem from './OrderItem';
import OrderForm from './OrderFrom';

function OrderList(){

    const [orders, setOrders]=useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        const token = localStorage.getItem('token');
        axios.get('/api/orders', {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        .then(res=>{
            setOrders(res.data);
            setLoading(false);
        })
        .catch(err=>{
            console.error('Error al consultar orders: ',err)
            setLoading(false);
        })
    },[])

    if(loading) return <p>Cargando orden desde MONGODB</p>

    const handleCreate = (newOrder)=>{
        setOrders([...orders, newOrder]);
    };

    const handleDelete = async (id) => {
        const token = localStorage.getItem('token');
         await axios.delete(`/api/orders/${id}`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
       setOrders(orders.filter(t => t._id !== id));
   };

    return(
        <div>
            <h2>Ordenes: </h2>
            
            <OrderForm onOrderCreated={handleCreate}/>

            {orders.length === 0 ? (<p>No hay ordenes registradas</p>) : (
                <ul>
                    {orders.map (orden=>(
                        <OrderItem key={orden._id} orden={orden} onDelete={handleDelete}/>
                    ))}
                </ul>)}
        </div>
    )
}

export default OrderList;