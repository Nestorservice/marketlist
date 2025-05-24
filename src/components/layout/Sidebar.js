// src/components/layout/Sidebar.js
import React from 'react';
import { useAuth } from '../../contexts/AuthContext'; // Pour afficher l'UID

function Sidebar({ activeSection, setActiveSection, isSidebarOpen, toggleSidebar }) {
  const { user } = useAuth();

  const navItems = [
    { name: 'Foyers', id: 'foyers' },
    { name: 'Plats', id: 'plats' },
    { name: 'Planning', id: 'planning' },
    { name: 'Stock', id: 'stock' },
    { name: 'Courses', id: 'courses' },
    { name: 'Paramètres', id: 'settings' },
  ];

  return (
    <>
      {/* Overlay pour mobile quand la sidebar est ouverte */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={toggleSidebar}
        ></div>
      )}

      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-green-700 text-white shadow-lg transform transition-transform duration-300 ease-in-out z-30
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}
      >
        <div className="p-6 text-center border-b border-green-600">
          <h2 className="text-3xl font-extrabold mb-2">Menu</h2>
          {user?.uid && (
            <p className="text-xs opacity-75 break-all">
              ID: {user.uid}
            </p>
          )}
        </div>
        <nav className="mt-8">
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => {
                    setActiveSection(item.id);
                    if (window.innerWidth < 768) { // Fermer la sidebar sur mobile après la sélection
                      toggleSidebar();
                    }
                  }}
                  className={`w-full text-left px-6 py-3 text-lg font-medium transition-colors duration-200 rounded-lg mx-2
                    ${activeSection === item.id
                      ? 'bg-green-500 text-white shadow-md'
                      : 'hover:bg-green-600 hover:text-white'
                    }`}
                >
                  {item.name}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}

export default Sidebar;
