import { useEffect, useState } from "react";
import axios from 'axios';
const API_URL = import.meta.env.VITE_API_URL || "https://reservas-api-ofl4.onrender.com";

function ProductForm({onProductCreated}){
    const [nombre, setNombre]=useState('');
    const [descripcion, setDescripcion]=useState('');
    const [precio, setPrecio]=useState('');
    const [categoria, setCategoria]=useState('');
    const [stock, setStock] = useState("");
    
    const handleSubmit= async(e)=>{
        e.preventDefault(); //para detener el comportamiento antiguo y que react mantenga el control sin parpadear
        const token=localStorage.getItem('token');
        const {data} = await axios.post(`${API_URL}/api/products`,{name:nombre, description:descripcion, price:Number(precio), category:categoria, stock:Number(stock)}, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        });
        onProductCreated(data);
        setNombre('');
        setDescripcion('');
        setPrecio('');
        setCategoria('');
        setStock('');
    }

    return(
        <form onSubmit={handleSubmit}>
            <input value={nombre} onChange={e=>setNombre(e.target.value)} placeholder="Nombre producto"/>
            <input value={descripcion} onChange={e=>setDescripcion(e.target.value)} placeholder="Descripción producto"/>
            <input type="number" value={precio} onChange={e=>setPrecio(e.target.value)} placeholder="Precio"/>
            <input value={categoria} onChange={e=>setCategoria(e.target.value)} placeholder="Categoría"/>
            <input type="number" value={stock} onChange={e=>setStock(e.target.value)} placeholder="stock"/>

            <button type="submit">Agregar producto</button>
        </form>
    )

}

export default ProductForm;