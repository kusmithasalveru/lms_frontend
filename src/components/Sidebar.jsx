import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
    Home,
    BookOpen,
    HelpCircle,
    Calendar,
    Clock,
    X,
    ChevronRight,
    ChevronDown,
    User,
    FileText,
    Award,
    Tag,
    Bell
} from 'lucide-react';
import { recentActivities, courses } from '../data/mockData.jsx';

const Sidebar = ({ isOpen, onClose }) => {
    const location = useLocation();
    const [expandedSections, setExpandedSections] = useState({
        sitePages: true,
        myCourses: true
    });

    const toggleSection = (section) => {
        setExpandedSections(prev => ({
            ...prev,
            [section]: !prev[section]
        }));
    };

    const navigationItems = [
        { name: 'Dashboard', href: '/dashboard', icon: Home },
        { name: 'Site home', href: '/', icon: Home },
    ];

    const sitePagesItems = [
        { name: 'My courses', href: '/courses', icon: BookOpen },
        { name: 'Site blogs', href: '/blogs', icon: FileText },
        { name: 'Site badges', href: '/badges', icon: Award },
        { name: 'Tags', href: '/tags', icon: Tag },
        { name: 'Site announcements', href: '/announcements', icon: Bell },
    ];

    const isActive = (path) => {
        return location.pathname === path;
    };

    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onClose}
                />
            )}

            {/* Sidebar */}
            <div className={`
        fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 lg:static lg:z-auto
      `}>
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
                        <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                            <User className="h-5 w-5 mr-3 text-gray-600" />
                            Navigation
                        </h2>
                        <button
                            onClick={onClose}
                            className="lg:hidden p-1.5 rounded-md hover:bg-gray-100 transition-colors"
                        >
                            <X className="h-5 w-5 text-gray-500" />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 px-4 py-4 space-y-2 overflow-y-auto">
                        {navigationItems.map((item) => {
                            const Icon = item.icon;
                            return (
                                <Link
                                    key={item.name}
                                    to={item.href}
                                    className={`
                    flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors cursor-pointer
                    ${isActive(item.href) ? 'bg-blue-50 text-blue-700' : 'text-gray-700 hover:bg-gray-100'}
                  `}
                                    onClick={onClose}
                                    aria-label={`Navigate to ${item.name}`}
                                >
                                    <Icon className="h-4 w-4 flex-shrink-0" />
                                    <span className="truncate">{item.name}</span>
                                </Link>
                            );
                        })}

                        {/* Site pages section */}
                        <div className="mt-6">
                            <button
                                onClick={() => toggleSection('sitePages')}
                                className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-red-500 cursor-pointer"
                                aria-label="Toggle site pages section"
                                aria-expanded={expandedSections.sitePages}
                            >
                                <span>Site pages</span>
                                {expandedSections.sitePages ?
                                    <ChevronDown className="h-4 w-4 flex-shrink-0" /> :
                                    <ChevronRight className="h-4 w-4 flex-shrink-0" />
                                }
                            </button>

                            {expandedSections.sitePages && (
                                <div className="ml-4 mt-2 space-y-1">
                                    {sitePagesItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <Link
                                                key={item.name}
                                                to={item.href}
                                                className={`
                          flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm transition-colors cursor-pointer
                          ${isActive(item.href) ? 'bg-blue-50 text-blue-700' : 'text-gray-600 hover:bg-gray-100'}
                        `}
                                                onClick={onClose}
                                                aria-label={`Navigate to ${item.name}`}
                                            >
                                                <Icon className="h-4 w-4 flex-shrink-0" />
                                                <span className="truncate">{item.name}</span>
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>


                        {/* My courses section */}
                        <div className="mt-6">
                            <button
                                onClick={() => toggleSection('myCourses')}
                                className="flex items-center justify-between w-full px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-100 rounded-md transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-red-500 cursor-pointer"
                                aria-label="Toggle my courses section"
                                aria-expanded={expandedSections.myCourses}
                            >
                                <span>My courses</span>
                                {expandedSections.myCourses ?
                                    <ChevronDown className="h-4 w-4 flex-shrink-0" /> :
                                    <ChevronRight className="h-4 w-4 flex-shrink-0" />
                                }
                            </button>

                            {expandedSections.myCourses && (
                                <div className="ml-4 mt-2 space-y-1">
                                    <Link
                                        to="/icpc2024"
                                        className="flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                                        onClick={onClose}
                                        aria-label="Navigate to ICPC 2024 course"
                                    >
                                        <ChevronRight className="h-3 w-3 flex-shrink-0" />
                                        <span className="truncate">icpc2024</span>
                                    </Link>

                                    {courses.slice(0, 10).map((course) => (
                                        <Link
                                            key={course.id}
                                            to={`/course/${course.id}`}
                                            className="flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm text-gray-600 hover:bg-gray-100 transition-colors cursor-pointer"
                                            onClick={onClose}
                                            aria-label={`Navigate to ${course.name}`}
                                        >
                                            <ChevronRight className="h-3 w-3 flex-shrink-0" />
                                            <span className="truncate">{course.code} {course.semester}</span>
                                        </Link>
                                    ))}

                                    <Link
                                        to="/courses"
                                        className="flex items-center space-x-3 px-3 py-2.5 rounded-md text-sm text-blue-600 hover:bg-blue-50 transition-colors cursor-pointer"
                                        onClick={onClose}
                                        aria-label="View all courses"
                                    >
                                        <ChevronRight className="h-3 w-3 flex-shrink-0" />
                                        <span className="truncate">More...</span>
                                    </Link>
                                </div>
                            )}
                        </div>
                    </nav>

                    {/* Scroll to top button */}
                    <div className="px-4 py-4 border-t border-gray-200">
                        <button 
                            className="w-full flex items-center justify-center p-2.5 bg-red-600 text-white rounded-full hover:bg-red-700 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-red-500 cursor-pointer"
                            aria-label="Scroll to top"
                        >
                            <ChevronRight className="h-4 w-4 transform rotate-[-90deg]" />
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Sidebar;
