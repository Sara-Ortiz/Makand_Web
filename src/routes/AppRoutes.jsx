import { Routes, Route } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';

// Importaciones del módulo de Compras
import { ComprasPage } from '../features/compras/Compras';
import { ProveedoresPage } from '../features/compras/Proveedores';
import { SubalquilerPage } from '../features/compras/Subalquiler';

// Importación del Dashboard (ajusta la ruta si lo moviste a una carpeta)
import { DashboardPage } from '../features/dashboard/dashboard';

// Componentes temporales para los módulos que faltan
const TempUsers = () => <div style={{padding: '20px'}}><h2>👥 Gestión de Usuarios</h2></div>;
const TempProyectos = () => <div style={{padding: '20px'}}><h2>🏗️ Módulo de Proyectos (En construcción)</h2></div>;
const TempVentas = () => <div style={{padding: '20px'}}><h2>💰 Módulo de Ventas (En construcción)</h2></div>;

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout><DashboardPage /></MainLayout>} />
      <Route path="/usuarios" element={<MainLayout><TempUsers /></MainLayout>} />
      
      {/* Rutas de Compras */}
      <Route path="/compras" element={<MainLayout><ComprasPage /></MainLayout>} />
      <Route path="/proveedores" element={<MainLayout><ProveedoresPage /></MainLayout>} />
      <Route path="/subalquiler" element={<MainLayout><SubalquilerPage /></MainLayout>} />

      {/* Rutas temporales para los demás */}
      <Route path="/proyectos" element={<MainLayout><TempProyectos /></MainLayout>} />
      <Route path="/ventas" element={<MainLayout><TempVentas /></MainLayout>} />
    </Routes>
  );
};