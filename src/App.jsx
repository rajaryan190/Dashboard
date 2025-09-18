import React, { useState } from 'react';
import Header from './components/Header';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar'; // Add this import

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      <Sidebar isCollapsed={sidebarCollapsed} /> {/* Render Sidebar */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onToggleSidebar={toggleSidebar} />
        <Dashboard sidebarCollapsed={sidebarCollapsed} onToggleSidebar={toggleSidebar} />
      </div>
    </div>
  );
}

export default App;