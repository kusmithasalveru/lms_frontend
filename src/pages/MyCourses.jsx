import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Search, Filter, Download, BookOpen, Calendar, SortAsc } from 'lucide-react';
import { courses } from '../data/mockData.jsx';
import CourseCard from '../components/CourseCard';

const MyCourses = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [sortBy, setSortBy] = useState('name');
    const [viewMode, setViewMode] = useState('card');
    const navigate = useNavigate();
    const location = useLocation();

    // Seed searchTerm from query param ?q=
    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const q = params.get('q');
        if (q) {
            setSearchTerm(q);
        }
    }, [location.search]);

    // Enhanced course data with progress and styling
    const courseCards = [
        {
            id: 1,
            name: "ADAPTIVE SOFTWARE ENGINEERING 2024-2025 SUMMER TERM ACCELERATION",
            code: "ADAP-23CI2001",
            progress: 25,
            pattern: "bg-gray-100",
            icon: "🔧",
            semester: "2024-2025 SUMMER TERM",
            credits: 3
        },
        {
            id: 2,
            name: "AWS CERTIFIED DEVOPS ENGINEER - PROFESSIONAL 2024-2025 SUMMER TERM",
            code: "AWS-DEVOPS-2024",
            progress: 60,
            pattern: "bg-blue-100",
            icon: "☁️",
            semester: "2024-2025 SUMMER TERM",
            credits: 4
        },
        {
            id: 3,
            name: "CAMPUS RECRUITMENT: LOGIC BUILDING SKILLS 2024-2025 SUMMER TERM",
            code: "CAMP-CRTCODL1V1",
            progress: 85,
            pattern: "bg-green-100",
            icon: "💼",
            semester: "2024-2025 SUMMER TERM",
            credits: 2
        },
        {
            id: 4,
            name: "CI/CD AND CLOUD DEVOPS 2025-2026 ODD SEMESTER",
            code: "CI/C-23SDCS13A",
            progress: 15,
            pattern: "bg-purple-100",
            icon: "🚀",
            semester: "2025-2026 ODD SEMESTER",
            credits: 3
        },
        {
            id: 5,
            name: "DATA ANALYTICS AND VISUALIZATION 2024-2025 SUMMER TERM ACCELERATION",
            code: "DATA-23CS2227F",
            progress: 40,
            pattern: "bg-pink-100",
            icon: "📊",
            semester: "2024-2025 SUMMER TERM",
            credits: 3
        },
        {
            id: 6,
            name: "DISTRIBUTED COMPUTING 2024-2025 SUMMER TERM ACCELERATION",
            code: "DIST-23CS4106",
            progress: 70,
            pattern: "bg-yellow-100",
            icon: "🌐",
            semester: "2024-2025 SUMMER TERM",
            credits: 4
        },
        {
            id: 7,
            name: "GLOBAL LOGIC BUILDING CONTEST",
            code: "GLOB-23UC0014",
            progress: 90,
            pattern: "bg-orange-100",
            icon: "🧩",
            semester: "2024-2025 SUMMER TERM",
            credits: 1
        },
        {
            id: 8,
            name: "ICPC 2024 - Student & Mentor Registration",
            code: "ICPC-2024",
            progress: 100,
            pattern: "bg-indigo-100",
            icon: "🏆",
            semester: "2024-2025 SUMMER TERM",
            credits: 0
        },
        {
            id: 9,
            name: "INTEGRATED PROFESSIONAL ENGLISH 2023-2024 ODD",
            code: "IPE-23UC0014",
            progress: 55,
            pattern: "bg-teal-100",
            icon: "📚",
            semester: "2023-2024 ODD SEMESTER",
            credits: 2
        },
        {
            id: 10,
            name: "MICROSOFT CERTIFIED: DEVOPS ENGINEER EXPERT 2024-2025 SUMMER TERM",
            code: "MS-DEVOPS-2024",
            progress: 30,
            pattern: "bg-cyan-100",
            icon: "🔧",
            semester: "2024-2025 SUMMER TERM",
            credits: 4
        },
        {
            id: 11,
            name: "PROBABILITY, STATISTICS & QUEUEING THEORY 2025-2026 ODD SEMESTER",
            code: "PROB-23MT2005",
            progress: 10,
            pattern: "bg-red-100",
            icon: "📈",
            semester: "2025-2026 ODD SEMESTER",
            credits: 3
        },
        {
            id: 12,
            name: "SOFTWARE VERIFICATION AND VALIDATION 2025-2026 ODD SEMESTER",
            code: "SOFT-23SMD3101A",
            progress: 45,
            pattern: "bg-emerald-100",
            icon: "✅",
            semester: "2025-2026 ODD SEMESTER",
            credits: 4
        }
    ];

    const filteredCourses = courseCards.filter(course =>
        course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.code.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const sortedCourses = [...filteredCourses].sort((a, b) => {
        switch (sortBy) {
            case 'name':
                return a.name.localeCompare(b.name);
            case 'progress':
                return b.progress - a.progress;
            case 'code':
                return a.code.localeCompare(b.code);
            default:
                return 0;
        }
    });

    return (
        <div className="max-w-7xl mx-auto">
            {/* Breadcrumbs */}
            <div className="mb-6">
                <nav className="text-sm text-gray-600" aria-label="Breadcrumb">
                    <span>Dashboard</span>
                    <span className="mx-2">›</span>
                    <span>Site pages</span>
                    <span className="mx-2">›</span>
                    <span className="text-gray-900 font-medium">My courses</span>
                </nav>
            </div>

            {/* Course Overview Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 flex items-center">
                    <span className="w-2 h-2 bg-red-500 rounded-full mr-3"></span>
                    Course Overview
                </h1>
                <p className="text-gray-600 mt-2">Manage and track your enrolled courses</p>
            </div>

            {/* Search and Filter Controls */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6 mb-8">
                <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <button className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-2xl text-sm font-medium transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                            All Courses
                        </button>
                        <div className="relative flex-1 max-w-md">
                            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                            <input
                                type="text"
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-2xl text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent shadow-sm"
                                aria-label="Search courses"
                            />
                        </div>
                    </div>
                    <div className="flex items-center space-x-3">
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="px-4 py-2.5 border border-gray-300 rounded-2xl text-sm focus:ring-2 focus:ring-red-500 focus:border-transparent cursor-pointer"
                            aria-label="Sort courses by"
                        >
                            <option value="name">Sort by name</option>
                            <option value="progress">Sort by progress</option>
                            <option value="code">Sort by code</option>
                        </select>
                        <button
                            className={`px-4 py-2.5 rounded-2xl text-sm font-medium transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500 ${viewMode === 'card'
                                    ? 'bg-red-600 text-white'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            onClick={() => setViewMode('card')}
                            aria-label="Card view"
                        >
                            Card View
                        </button>
                    </div>
                </div>
            </div>

            {/* Course Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {sortedCourses.map((course) => (
                    <CourseCard
                        key={course.id}
                        course={course}
                        onClick={(course) => {
                            navigate(`/course/${course.id}`);
                        }}
                    />
                ))}
            </div>

            {/* Empty State */}
            {sortedCourses.length === 0 && (
                <div className="text-center py-12">
                    <div className="text-gray-400 mb-4">
                        <BookOpen className="w-16 h-16 mx-auto" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No courses found</h3>
                    <p className="text-gray-500 text-sm">
                        {searchTerm ? 'Try adjusting your search terms' : 'You haven\'t enrolled in any courses yet'}
                    </p>
                </div>
            )}

            {/* Load More */}
            {sortedCourses.length > 0 && (
                <div className="mt-8 text-center">
                    <button className="text-red-600 hover:text-red-700 text-sm font-medium transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500">
                        Load more courses
                    </button>
                </div>
            )}
        </div>
    );
};

export default MyCourses;