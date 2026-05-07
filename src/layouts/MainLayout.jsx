import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, ShoppingCart, Briefcase, 
  Banknote, LogOut, ChevronDown, ChevronUp, 
  UserCircle, Package, Truck, Receipt
} from 'lucide-react';

export const MainLayout = ({ children }) => {
  const location = useLocation();
  // Estado para saber qué menú está abierto
  const [openMenus, setOpenMenus] = useState({});

  const toggleMenu = (name) => {
    setOpenMenus(prev => ({
      ...prev,
      [name]: !prev[name]
    }));
  };

  const menuItems = [
    { name: 'Dashboard', path: '/', icon: LayoutDashboard },
    { name: 'Usuarios', path: '/usuarios', icon: Users },
    { 
      name: 'Compras', 
      icon: ShoppingCart,
      subItems: [
        { name: 'Compras', path: '/compras', icon: Receipt },
        { name: 'Proveedores', path: '/proveedores', icon: Users },
        { name: 'Subalquiler', path: '/subalquiler', icon: Truck },
      ]
    },
    { 
      name: 'Proyectos', 
      icon: Briefcase,
      subItems: [
        { name: 'Proyectos', path: '/proyectos', icon: Briefcase },
        { name: 'Pedido', path: '/pedidos', icon: Receipt }, // Con sub-ítems si prefieres
        { name: 'Domicilios', path: '/domicilios', icon: Truck },
        { name: 'Maquinaria', path: '/maquinaria', icon: Package },
      ]
    },
    { 
      name: 'Ventas', 
      icon: Banknote,
      subItems: [
        { name: 'Ventas', path: '/ventas', icon: Banknote },
        { name: 'Clientes', path: '/clientes', icon: UserCircle },
        { name: 'Abonos', path: '/abonos', icon: Receipt },
      ]
    },
  ];

  return (
    <div className="main-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="logo-icon"><Briefcase size={24} /></div>
          <div>
            <strong style={{ display: 'block' }}>Makand</strong>
            <small style={{ display: 'block', color: '#888' }}>Construcción</small>
          </div>
        </div>

        <nav className="nav-menu">
          {menuItems.map((item) => {
            const hasSubItems = item.subItems && item.subItems.length > 0;
            const isOpen = openMenus[item.name];

            return (
              <div key={item.name}>
                {hasSubItems ? (
                  // Botón para menús con hijos
                  <div className="nav-item dropdown-btn" onClick={() => toggleMenu(item.name)}>
                    <item.icon size={20} />
                    <span>{item.name}</span>
                    {isOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                ) : (
                  // Link normal
                  <Link to={item.path} className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}>
                    <item.icon size={20} />
                    <span>{item.name}</span>
                  </Link>
                )}

                {/* Sub-ítems (se muestran solo si isOpen es true) */}
                {hasSubItems && isOpen && (
                  <div className="sub-menu">
                    {item.subItems.map(sub => (
                      <Link 
                        key={sub.path} 
                        to={sub.path} 
                        className={`sub-item ${location.pathname === sub.path ? 'active' : ''}`}
                      >
                        <sub.icon size={18} />
                        <span>{sub.name}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        
        {/* Footer del sidebar con el cerrar sesión que ya tenías */}
      </aside>

      <main className="content-area">
        {children}
      </main>
    </div>
  );
};