import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { addDays } from 'date-fns';
import {
    Clock,
    BookOpen,
    Upload,
    CheckCircle,
    ChevronRight,
    Calendar as CalendarIcon,
    Plus,
    FileText,
    Award,
    Tag,
    Bell
} from 'lucide-react';
import { courses } from '../data/mockData';
import { useAuth } from '../contexts/AuthContext';
import CalendarComponent from '../components/CalendarComponent';
import CourseCard from '../components/CourseCard';

const Dashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();
    const [upcomingDeadlines, setUpcomingDeadlines] = useState([]);
    const [isCustomizeOpen, setIsCustomizeOpen] = useState(false);
    const [widgets, setWidgets] = useState({ upcoming: true, recently: true, calendar: true });

    const recentItems = [
        {
            name: 'Introduction to React',
            icon: <BookOpen className="w-5 h-5" />,
            link: '/courses/react-intro'
        },
        {
            name: 'JavaScript Fundamentals',
            icon: <BookOpen className="w-5 h-5" />,
            link: '/courses/js-fundamentals'
        },
        {
            name: 'Web Development',
            icon: <BookOpen className="w-5 h-5" />,
            link: '/courses/web-dev'
        }
    ];

    const recentCourses = courses.slice(0, 3).map(course => ({
        ...course,
        progress: Math.floor(Math.random() * 100),
        pattern: course.color?.replace('bg-', 'bg-').replace('-500', '-100') || 'bg-gray-100',
        icon: '📚'
    }));

    const handleFileUpload = () => {
        // Mock implementation
        console.log('Handling file upload');
    };

    const handleQuizAttempt = () => {
        // Mock implementation
        console.log('Starting quiz');
    };

    useEffect(() => {
        const today = new Date();
        const nextWeek = addDays(today, 7);

        const upcoming = [];
        courses.forEach(course => {
            course.assignments.forEach(assignment => {
                const dueDate = new Date(assignment.dueDate);
                if (dueDate >= today && dueDate <= nextWeek) {
                    upcoming.push({ ...assignment, course: course.name, type: 'assignment' });
                }
            });
            course.quizzes.forEach(quiz => {
                const dueDate = new Date(quiz.dueDate);
                if (dueDate >= today && dueDate <= nextWeek) {
                    upcoming.push({ ...quiz, course: course.name, type: 'quiz' });
                }
            });
        });

        setUpcomingDeadlines(upcoming.sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate)));
    }, []);

    return (
        <main className="min-h-screen bg-gray-50 px-4 py-6">
            <div className="max-w-7xl ml-0 mr-4 xl:mr-8">
                {/* Dashboard Header */}
                <header className="mb-6">
                    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                            <h1 className="text-2xl font-semibold text-gray-900 tracking-tight">
                                Welcome back, {user?.name}
                            </h1>
                            <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-medium bg-blue-50 text-blue-700">
                                <Clock className="w-4 h-4 mr-2" />
                                {new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                            </span>
                        </div>
                        <button
                            className="group flex items-center px-5 py-2.5 bg-blue-600 text-white rounded-xl shadow-sm hover:bg-blue-700 transition-all duration-300 focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 cursor-pointer"
                            aria-label="Customize Dashboard Settings"
                            onClick={() => setIsCustomizeOpen(true)}
                        >
                            <span>Customize Dashboard</span>
                            <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <section className="xl:col-span-2 space-y-8">
                        {/* Upcoming Deadlines */}
                        {widgets.upcoming && (
                            <article className="bg-white rounded-2xl shadow-sm border border-gray-200">
                                <header className="px-4 sm:px-6 py-4 sm:py-5 border-b border-gray-200">
                                    <h2 className="text-lg sm:text-xl font-semibold text-gray-900 flex items-center">
                                        <CalendarIcon className="w-5 h-5 mr-2 sm:mr-3 text-red-600" />
                                        Upcoming Deadlines
                                    </h2>
                                </header>

                                <div className="divide-y divide-gray-100">
                                    {upcomingDeadlines.length > 0 ? (
                                        upcomingDeadlines.map((item, index) => (
                                            <div
                                                key={index}
                                                className="px-4 sm:px-6 py-4 sm:py-5 hover:bg-gray-50 transition-colors duration-200"
                                            >
                                                <div className="flex items-start gap-3 sm:gap-4">
                                                    <div className="flex-shrink-0">
                                                        <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center ${item.type === 'assignment'
                                                            ? 'bg-red-100 text-red-600'
                                                            : 'bg-green-100 text-green-600'
                                                            }`}>
                                                            {item.type === 'assignment' ? <Upload className="w-4 h-4 sm:w-5 sm:h-5" /> : <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />}
                                                        </div>
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <h3 className="text-sm font-medium text-gray-900 mb-1 truncate">
                                                            {item.course}
                                                        </h3>
                                                        <p className="text-xs sm:text-sm text-gray-600">
                                                            {new Date(item.dueDate).toLocaleDateString('en-US', {
                                                                weekday: 'long',
                                                                month: 'long',
                                                                day: 'numeric'
                                                            })}
                                                        </p>
                                                        <p className="text-sm text-gray-700 font-medium mt-2 line-clamp-2">
                                                            {item.title}
                                                        </p>
                                                        <button
                                                            className={`mt-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer focus:ring-2 focus:ring-offset-2 ${item.type === 'assignment'
                                                                ? 'bg-red-600 hover:bg-red-700 text-white focus:ring-red-500'
                                                                : 'bg-green-600 hover:bg-green-700 text-white focus:ring-green-500'
                                                                }`}
                                                            onClick={item.type === 'assignment' ? handleFileUpload : handleQuizAttempt}
                                                        >
                                                            {item.type === 'assignment' ? 'Submit Assignment' : 'Start Quiz'}
                                                        </button>
                                                    </div>
                                                    <time className="text-xs sm:text-sm text-gray-500 flex-shrink-0 hidden sm:block">
                                                        {new Date(item.dueDate).toLocaleTimeString('en-US', {
                                                            hour: '2-digit',
                                                            minute: '2-digit'
                                                        })}
                                                    </time>
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 sm:px-6 py-8 sm:py-12 text-center">
                                            <div className="text-gray-400 mb-4">
                                                <CalendarIcon className="w-16 h-16 mx-auto" />
                                            </div>
                                            <h3 className="text-lg font-medium text-gray-900 mb-2">No upcoming deadlines</h3>
                                            <p className="text-gray-500 text-sm">You're all caught up! Check back later for new assignments and quizzes.</p>
                                        </div>
                                    )}
                                </div>
                            </article>
                        )}

                        {/* Recently Accessed */}
                        {widgets.recently && (
                            <article className="bg-white rounded-2xl shadow-sm border border-gray-200">
                                <header className="px-6 py-5 border-b border-gray-200">
                                    <h2 className="text-xl font-semibold text-gray-900 flex items-center gap-2">
                                        <span className="w-2 h-2 bg-red-500 rounded-full"></span>
                                        Recently Accessed
                                    </h2>
                                </header>
                                <div className="p-5">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                        {recentCourses.map((course, index) => (
                                            <CourseCard
                                                key={course.id}
                                                course={course}
                                                onClick={(course) => {
                                                    navigate(`/course/${course.id}`);
                                                }}
                                            />
                                        ))}
                                    </div>
                                    <div className="mt-6 text-center">
                                        <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium text-sm transition-colors duration-300 cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
                                            View All Items
                                            <ChevronRight className="w-4 h-4 ml-1" />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        )}
                    </section>

                    {/* Calendar Sidebar */}
                    <aside className="xl:col-span-1">
                        {widgets.calendar && (
                            <div className="sticky top-6">
                                <CalendarComponent />
                            </div>
                        )}
                    </aside>
                </div>
            </div>
            {isCustomizeOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center">
                    <div className="absolute inset-0 bg-black/40" onClick={() => setIsCustomizeOpen(false)} />
                    <div className="relative bg-white rounded-2xl shadow-2xl border border-gray-200 w-full max-w-lg mx-4">
                        <div className="px-6 py-4 border-b border-gray-100">
                            <h3 className="text-lg font-semibold text-gray-900">Customize Dashboard</h3>
                        </div>
                        <div className="px-6 py-4 space-y-4">
                            <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-800">Show Upcoming Deadlines</span>
                                <input type="checkbox" checked={widgets.upcoming} onChange={(e) => setWidgets(v => ({ ...v, upcoming: e.target.checked }))} />
                            </label>
                            <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-800">Show Recently Accessed</span>
                                <input type="checkbox" checked={widgets.recently} onChange={(e) => setWidgets(v => ({ ...v, recently: e.target.checked }))} />
                            </label>
                            <label className="flex items-center justify-between">
                                <span className="text-sm text-gray-800">Show Calendar</span>
                                <input type="checkbox" checked={widgets.calendar} onChange={(e) => setWidgets(v => ({ ...v, calendar: e.target.checked }))} />
                            </label>
                        </div>
                        <div className="px-6 py-4 border-t border-gray-100 flex items-center justify-end space-x-3">
                            <button className="px-4 py-2 rounded-2xl bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors" onClick={() => setIsCustomizeOpen(false)}>Close</button>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
};

export default Dashboard;
