import React from 'react';
import { useSelector } from 'react-redux';
import Sidebar from './Sidebar';
import Header from './Header';
import Footer from './Footer';

const Layout = ({ children }) => {
  const { sidebarOpen } = useSelector((state) => state.ui);

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar isOpen={sidebarOpen} />
      <Header />
      <main className="transition-all duration-300 pt-20 pb-8 px-6" style={{ marginLeft: sidebarOpen ? '256px' : '80px' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;