function ProductAdminItem({producto, onDelete}){
     const nombreProduct=producto.name;
     const descripcion=producto.description;
     const precio=producto.price;
     const categoria=producto.category;
     const piezas=producto.stock;

     return(
          <div>
               <li style={{listStyle:'none', marginBottom:'12px',padding:'10px'}}>
                   <p><strong>Producto: </strong>{nombreProduct}</p>
                   <p><strong>Descripción: </strong>{descripcion}</p> 
                   <p><strong>Precio: </strong>{precio}</p> 
                   <p><strong>Categroia: </strong>{categoria}</p> 
                   <p><strong>Piezas: </strong>{piezas}</p> 
                   <button onClick={()=>onDelete(producto._id)}>Borrar</button>
               </li>


          </div>
          
     )

}
export default ProductAdminItem;