import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Menu, Bell, User, LogOut, Search, UserCircle, Settings } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

const Topbar = ({ onToggleSidebar }) => {
    const { user, logout } = useAuth();
    const [showUserMenu, setShowUserMenu] = useState(false);
    const dropdownRef = useRef(null);
    const navigate = useNavigate();

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setShowUserMenu(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const getInitials = (fullName) => {
        if (!fullName) return 'U';
        const parts = fullName.trim().split(/\s+/);
        const first = parts[0]?.[0] || '';
        const last = parts[parts.length - 1]?.[0] || '';
        return `${first}${last}`.toUpperCase();
    };

    return (
        <>
            {/* Top Header - KL University Branding (hidden to match target UI) */}
            <div className="hidden">
                <div className="max-w-7xl mx-auto px-4 flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <div className="flex items-center space-x-3">
                            <img src="kl.png" alt="KL University" className="h-8 w-auto object-contain" />
                            <div className="flex flex-col justify-center">
                                <h1 className="text-lg font-bold leading-tight">KL</h1>
                                <p className="text-xs text-gray-300 leading-tight">DEEMED TO BE UNIVERSITY</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center space-x-6">
                        <div className="flex items-center space-x-2 text-sm">
                            <span className="text-gray-300">if You are not logged in.</span>
                        </div>
                        <div className="flex items-center space-x-3">
                            <span className="text-sm text-gray-300">moodle@kluniversity.in</span>
                            <span className="text-xs text-gray-400">|</span>
                            <a href="https://www.kluniversity.in" className="text-sm text-blue-300 hover:text-blue-200 transition-colors">
                                www.kluniversity.in
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Header - User Info and Navigation */}
            <header className="bg-gray-900 text-white">
                <div className="max-w-7xl mx-auto px-4 py-3">
                    <div className="flex items-center justify-between h-14">
                        {/* Left side - Menu button and logo */}
                        <div className="flex items-center space-x-4">
                            <button
                                onClick={onToggleSidebar}
                                className="lg:hidden p-2 rounded-md hover:bg-gray-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                aria-label="Toggle sidebar navigation"
                            >
                                <Menu className="h-6 w-6 text-gray-300" />
                            </button>
                            <div className="flex items-center space-x-4">
                                <img src="/kl-logo.png" alt="KL University" className="h-8 w-auto object-contain flex-shrink-0" />
                                <div className="flex flex-col justify-center">
                                    <h1 className="text-lg font-semibold leading-tight">
                                        KL Learning Management System
                                    </h1>
                                </div>
                            </div>
                        </div>

                        {/* Center - Search */}
                        <div className="flex-1 max-w-xl mx-8 hidden sm:block">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Search courses, assignments..."
                                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-gray-800 placeholder-gray-400 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                    onKeyDown={(e) => {
                                        if (e.key === 'Enter') {
                                            const searchTerm = e.currentTarget.value;
                                            if (searchTerm.trim()) {
                                                navigate(`/courses?q=${encodeURIComponent(searchTerm.trim())}`);
                                            }
                                        }
                                    }}
                                    aria-label="Search courses and assignments"
                                />
                            </div>
                        </div>

                        {/* Right side - User info and notifications */}
                        <div className="flex items-center space-x-4">
                            {/* Notifications */}
                            <button
                                className="relative p-2.5 rounded-full hover:bg-gray-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                aria-label="View notifications"
                            >
                                <Bell className="h-6 w-6 text-gray-300" />
                                <span className="absolute -top-1 -right-1 h-4 w-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                                    1
                                </span>
                            </button>

                            {/* User info with dropdown */}
                            <div className="relative" ref={dropdownRef}>
                                <button
                                    onClick={() => setShowUserMenu(!showUserMenu)}
                                    className="flex items-center space-x-3 p-2.5 rounded-lg hover:bg-gray-800 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                    aria-label="User menu"
                                    aria-expanded={showUserMenu}
                                >
                                    <div className="h-9 w-9 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                                        {getInitials(user?.name)}
                                    </div>
                                    <div className="text-left hidden sm:block">
                                        <p className="text-sm font-medium leading-tight">{user?.name}</p>
                                        <p className="text-xs text-gray-300 leading-tight">{user?.email}</p>
                                    </div>
                                </button>

                                {/* User dropdown menu */}
                                {showUserMenu && (
                                    <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-2xl py-3 z-50 border border-gray-100">
                                        {/* User Info Header */}
                                        <div className="px-4 py-3 border-b border-gray-100 bg-gradient-to-r from-blue-50 to-purple-50">
                                            <div className="flex items-center space-x-3">
                                                <div className="h-12 w-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                                                    <User className="h-6 w-6 text-white" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                                                    <p className="text-xs text-gray-600">ID: {user?.id}</p>
                                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Menu Options */}
                                        <div className="py-2">
                                            <button
                                                onClick={() => {
                                                    setShowUserMenu(false);
                                                    navigate('/profile');
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 flex items-center transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                                            >
                                                <UserCircle className="h-5 w-5 mr-3 text-blue-500" />
                                                View Profile
                                            </button>

                                            <button
                                                onClick={() => {
                                                    setShowUserMenu(false);
                                                    alert('Settings clicked!');
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 flex items-center transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                                            >
                                                <Settings className="h-5 w-5 mr-3 text-gray-500" />
                                                Settings
                                            </button>
                                        </div>

                                        {/* Logout Section */}
                                        <div className="border-t border-gray-100 pt-2">
                                            <button
                                                onClick={() => {
                                                    setShowUserMenu(false);
                                                    logout();
                                                }}
                                                className="w-full text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 hover:text-red-700 flex items-center transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                                            >
                                                <LogOut className="h-5 w-5 mr-3" />
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </header>
        </>
    );
};

export default Topbar;
