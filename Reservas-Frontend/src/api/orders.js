import { getToken } from './auth.js';

const BASE = import.meta.env.VITE_API_URL + '/orders';

function authHeaders(){
    return {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + getToken()
    };
}

export async function getOrders() {
   const res = await fetch (BASE, {
       headers:authHeaders()
   });
   if(!res.ok) throw new Error('Error al obener las ordenes');
   return res.json();
}

export async function createOrder(orderData){
   const res = await fetch(BASE, {
       method:'POST',
       headers: authHeaders(),
       body:JSON.stringify(orderData)
   });
   if (!res.ok) throw new Error('Error al crer la orden');
   return res.json();
}

export async function deleteOrder(id) {
   const res=await fetch(`${BASE}/${id}`,{
       method:'DELETE',
       headers:authHeaders()
   });
   if(!res.ok) throw new Error('Error al eliminar la orden');
   return res.json();
  
}

