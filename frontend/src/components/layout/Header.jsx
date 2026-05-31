import React from 'react';
import { FiMenu, FiBell, FiUser, FiSun, FiMoon } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { toggleSidebar, setTheme } from '../../store/slices/uiSlice';

const Header = () => {
  const dispatch = useDispatch();
  const { sidebarOpen, theme } = useSelector((state) => state.ui);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    dispatch(setTheme(newTheme));
    document.documentElement.classList.toggle('dark');
  };

  return (
    <header className="fixed top-0 right-0 left-0 bg-white shadow-sm z-10 transition-all duration-300" style={{ left: sidebarOpen ? '256px' : '80px' }}>
      <div className="flex justify-between items-center px-6 py-4">
        <button onClick={() => dispatch(toggleSidebar())} className="text-gray-600 hover:text-gray-900">
          <FiMenu className="w-5 h-5" />
        </button>
        
        <div className="flex items-center gap-4">
          <button className="text-gray-600 hover:text-gray-900">
            <FiBell className="w-5 h-5" />
          </button>
          <button onClick={toggleTheme} className="text-gray-600 hover:text-gray-900">
            {theme === 'light' ? <FiMoon className="w-5 h-5" /> : <FiSun className="w-5 h-5" />}
          </button>
          <button className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
            <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-secondary-500 rounded-full flex items-center justify-center text-white">
              <FiUser className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">Demo User</span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;