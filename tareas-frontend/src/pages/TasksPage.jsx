import { useNavigate } from 'react-router-dom';
import TaskList from '../components/TaskList';
import { logout } from '../api/auth';

function TasksPage() {
  const navigate = useNavigate();

  function handleLogout() {
    logout(); // Borra el token de localStorage
    navigate('/login'); // Redirige al login
  }

  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Gestor de tareas</h1>
        <button onClick={handleLogout}>Cerrar sesión</button>
      </div>
      <TaskList />
    </div>
  );
}

export default TasksPage;