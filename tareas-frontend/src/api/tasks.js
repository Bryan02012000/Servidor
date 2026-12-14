import { getToken } from "./auth";

const BASE = `${import.meta.env.VITE_API_URL}/tasks`;

function authHeaders(){
    return{
        'Content-Type':'application/json',
        'Authorization':`Bearer ${getToken()}`
    }

}

export async function getTask() {
    const res = await fetch (BASE, {
        headers:authHeaders()
    });
    if(!res.ok) throw new Error('Error al obener las treas');
    return res.json();
}

export async function createTask(taskData){
    const res = await fetch(BASE, {
        method:'POST',
        headers: authHeaders(),
        body:JSON.stringify(taskData)
    });
    if (!res.ok) throw new Error('Error al crer la tarea');
    return res.json();

}

export async function deleteTask(id) {
    const res=await fetch(`${BASE}/${id}`,{
        method:'DELETE',
        headers:authHeaders()
    });
    if(!res.ok) throw new Error('Error al eliminar la tareas');
    return res.json();
    
}