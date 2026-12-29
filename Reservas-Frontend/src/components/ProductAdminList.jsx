import {useState, useEffect} from 'react';
import axios from 'axios';
import ProductAdminItem from './ProductAdminItem';
import ProductForm from './ProductForm';
const API_URL = import.meta.env.VITE_API_URL || "https://reservas-api-ofl4.onrender.com";



function ProductAdminList(){

    const [products, setProducts]=useState([]);
    const [loading,setLoading]=useState(true);

    useEffect(()=>{
        axios.get(`${API_URL}/api/products`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        })
        .then(res=>{
            setProducts(res.data);
            setLoading(false);
        })
        .catch(err=>{
            console.error('Error al consultar los productos: ',err)
            setLoading(false);
        })
    },[])

    if(loading) return <p>Cargando productos desde MONGODB</p>

    const handleCreate = (newProduct)=>{
        setProducts([...products, newProduct]);
    };

    const handleDelete = async (id) => {
    await axios.delete(`${API_URL}/api/products/${id}`, {
        headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
        }
    });
       setProducts(products.filter(t => t._id !== id));
   };


    return(
        <div>
            <h2>Productos: </h2>

            <ProductForm onProductCreated={handleCreate}/>

            {products.length === 0 ? (<p>No hay productos registradas</p>) : (
                <ul>
                    {products.map (producto=>(
                        <ProductAdminItem key={producto._id} producto={producto} onDelete={handleDelete}/>
                    ))}
                </ul>)}
        </div>
    )
}

export default ProductAdminList;