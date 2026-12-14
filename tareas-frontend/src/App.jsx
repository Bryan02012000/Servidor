import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TasksPage from './pages/TasksPage';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <BrowserRouter>{/*Es el contenedor maestro de las rutas. Se conecta con la barra de direcciones del navegador (http://localhost:5173/...)
    vigila que la url está escrita y permite que los botones atrás y adelante funcionen */}
      <Routes>{/*Lee la url actual y elige únicamente la etiqueta Route que coinncida para dibujarla en pantalla*/}
        <Route path="/login" element={<LoginPage />} /> {/*Si la barra de direcciones termina en /login, dibuja loginPage*/}
        <Route path="/register" element={<RegisterPage />} /> {/*Si la barra de direcciones termina en /register, dibuja registerPage*/}
        {/*cuando el usuario está en la raíz, no abre taskPage de golpe, primero va a PrivateRoute*/}
        <Route
          path="/" 
          element={
            <PrivateRoute> /*PrivateRoute recibe a TaskPage como su hijo y ejecuta getToken. Si hay token si devulve TaskPage, sino nos lleva el login */
              <TasksPage />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;