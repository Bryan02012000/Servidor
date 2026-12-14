const BASE=`${import.meta.env.VITE_API_URL}/auth`;

export async function login(email, password){
    const res=await fetch(BASE+'/login',{
        method:'POST',
        headers:{'Content-Type': 'application/json'},
        body:JSON.stringify({email,password})
    });

    const data = await res.json();
    if (!res.ok) throw new Error(data.error);
    localStorage.setItem('token', data.token);
    return data;
}

export async function register(name, email, password) {
  const res = await fetch(`${BASE}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Error al registrar usuario');
  
  localStorage.setItem('token', data.token); // Guarda el JWT al registrarse
  return data;
}

export function logout() {
  localStorage.removeItem('token');
}

export function getToken() {
  return localStorage.getItem('token');
}