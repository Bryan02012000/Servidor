import { useEffect, useState } from "react";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || "https://reservas-api-ofl4.onrender.com";

function OrderForm({onOrderCreated}){
    const [user, setUsers]=useState([]);//
    const [products, setProducts]=useState([]);

    const [userId, setUserId]=useState('');
    const [productId, setProductId] = useState("");
    const [quantity, setQuantity] = useState(1);
    const [notas, setNotas] = useState("");
    const [status, setStatus] = useState("pendiente");

    // Cargar usuarios y productos para los <select>
    useEffect(() => {
        const token=localStorage.getItem('token');
        axios.get(`${API_URL}/api/users`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
            .then((res) => setUsers(res.data))
            .catch((err) => console.error("Error al cargar usuarios:", err));

        axios.get(`${API_URL}/api/products`, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error al cargar productos:", err));
  }, []);

    
    const handleSubmit= async(e)=>{
        e.preventDefault(); //para detener el comportamiento antiguo y que react mantenga el control sin parpadear
        const productoSeleccionado=products.find((p)=>p._id === productId);//Le pasa el objeto con ese id
        if (!productoSeleccionado) {alert("Selecciona un producto válido.");
            return;     
        }

        const stockDisponible = productoSeleccionado.stock ?? 0;

        if (stockDisponible <= 0){
            alert(`¡Alerta! "${productoSeleccionado.name}" está agotado.`);
            return;
        }

        if (Number(quantity) > stockDisponible) {
            alert(`Solo quedan ${stockDisponible} pieza(s) de "${productoSeleccionado.name}".`);
            return;
        }

        const totalCalculado = productoSeleccionado.price * Number(quantity);

        try{
            const token = localStorage.getItem('token');
            const {data} = await axios.post(`${API_URL}/api/orders`,{
                user:userId,
                items:[
                    {
                        product:productoSeleccionado._id,
                        quantity:Number(quantity),
                        price:productoSeleccionado.price
                    },
                ],
                total: totalCalculado,
                notes: notas,
                status: status,
            },{
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            onOrderCreated(data);
            //limpiar formulario
            setUserId("");
            setProductId("");
            setQuantity(1);
            setNotas("");
            setStatus("pendiente");

        }catch(err){
            console.error('Error al crear ordern'+err)

        }
    };


    return(
        <form onSubmit={handleSubmit}>
            <select value={userId} onChange={(e)=>setUserId(e.target.value)} required>
                <option value="">--Selecciona un usuario--</option>
                {user.map((u)=>(
                    <option key={u._id} value={u._id}>
                    {u.name}
                    </option>
                ))}
            </select>

            {/* Selector de Producto */}
            <select value={productId} onChange={(e) => setProductId(e.target.value)} required>
              <option value="">-- Selecciona un producto --</option>
              {products.map((p) => (
                <option key={p._id} value={p._id}>
                  {p.name} — ${p.price} (Stock: {p.stock ?? 0})
                </option>
              ))}
            </select>

            <input type="number" value={quantity} min="1" onChange={e=>setQuantity(e.target.value)} placeholder="Cantidad" required/>
            <input value={status} onChange={e=>setStatus(e.target.value)} placeholder="Estado (ej.pendiente)"/>
            <input value={notas} onChange={e=>setNotas(e.target.value)} placeholder="Notas (ej.sin cebolla)"/>

            <button type="submit">Agregar orden</button>
        </form>
    )

}

export default OrderForm;