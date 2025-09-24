import React, { useState } from 'react';
import Topbar from './Topbar.jsx';
import Sidebar from './Sidebar.jsx';

const Layout = ({ children }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Topbar */}
            <Topbar onToggleSidebar={toggleSidebar} />

            <div className="flex">
                {/* Sidebar - handles both desktop and mobile */}
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                {/* Main Content */}
                <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'ml-64' : 'ml-0'} lg:ml-64`}>
                    <div className="p-3 lg:p-4 xl:p-6">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;