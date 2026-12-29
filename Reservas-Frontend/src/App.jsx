import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import ProductAdminList from './components/ProductAdminList';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import PrivateRoute from './components/PrivateRoute';
import OrderPage from './pages/OrderPage';

function App() {
  return (
    <BrowserRouter>
      <nav style={{ display: 'flex', gap: '16px', padding: '12px', borderBottom: '1px solid #ccc' }}>
        <Link to="/">Inicio</Link>
        <Link to="/orders">Órdenes</Link>
        <Link to="/products">Admin Productos</Link>
        <Link to="/login">Iniciar sesión</Link>
        <Link to="/register">Registrarse</Link>
      </nav>

      <div style={{ padding: '16px' }}>
        <Routes>
          {/* Rutas públicas */}
          <Route path="/" element={<h1>Bienvenido al Sistema de Reservaciones</h1>} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Ruta protegida: cualquier usuario logueado */}
          <Route
            path="/orders"
            element={
              <PrivateRoute>
                <OrderPage />
              </PrivateRoute>
            }
          />

          {/* Ruta protegida: SOLO admin */}
          <Route
            path="/products"
            element={
              <PrivateRoute requiredRole="admin">
                <ProductAdminList />
              </PrivateRoute>
            }
          />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;