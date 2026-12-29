function OrderItem({orden, onDelete}){
     const cliente=orden.user?.name || "Cliente no asignado";
     const notas=orden.notes || "Sin notas";
     const estado=orden.status || "pendiente";

     return(
          <div>
               <li style={{listStyle:'none', marginBottom:'12px',padding:'10px'}}>
                   <p><strong>Pedido de: </strong>{cliente}</p> 
                   <p><strong>Estado: </strong>{estado}</p> 
                   <p><strong>Notas: </strong>{notas}</p> 

                    <h3>Productos:</h3>
                    <ul>
                    {orden.items.map((item)=>(
                         <li key={item._id}>
                             <strong>Cantidad: </strong>  {item.quantity} x <strong>Producto: </strong>{item.product?.name} <strong>Costo de producto:</strong> ${item.price}
                         </li>
                    ))}
                    </ul>
                    <button onClick={()=>onDelete(orden._id)}>Borrar Orden</button>

               </li>
               

               <strong>Total: ${orden.total}</strong>


          </div>
          
     )

}
export default OrderItem;