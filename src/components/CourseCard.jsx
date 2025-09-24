import React from 'react';
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ course, onClick }) => {
    const navigate = useNavigate();

    const handleClick = () => {
        if (onClick) {
            onClick(course);
        } else {
            navigate(`/course/${course.id}`);
        }
    };

    const getProgressColor = (progress) => {
        if (progress >= 80) return 'bg-green-500';
        if (progress >= 60) return 'bg-yellow-500';
        if (progress >= 40) return 'bg-orange-500';
        return 'bg-red-500';
    };

    const getProgressTextColor = (progress) => {
        if (progress >= 80) return 'text-green-700';
        if (progress >= 60) return 'text-yellow-700';
        if (progress >= 40) return 'text-orange-700';
        return 'text-red-700';
    };

    return (
        <div
            onClick={handleClick}
            className="group bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer transform hover:scale-105 focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            role="button"
            tabIndex={0}
            aria-label={`View course: ${course.name}`}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleClick();
                }
            }}
        >
            {/* Course Pattern Background */}
            <div className={`h-32 ${course.pattern || 'bg-gray-100'} relative`}>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10"></div>
                
                {/* Progress Bar */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-200">
                    <div 
                        className={`h-full ${getProgressColor(course.progress || 0)} transition-all duration-500`}
                        style={{ width: `${course.progress || 0}%` }}
                    />
                </div>

                {/* Progress Percentage */}
                <div className="absolute top-4 right-4">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full bg-white/90 ${getProgressTextColor(course.progress || 0)}`}>
                        {course.progress || 0}% complete
                    </span>
                </div>

                {/* Course Icon */}
                <div className="absolute bottom-4 left-4">
                    <span className="text-2xl">{course.icon || '📚'}</span>
                </div>

                {/* Menu Button */}
                <div className="absolute top-4 left-4">
                    <button 
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-white/20"
                        onClick={(e) => {
                            e.stopPropagation();
                            alert('Course options menu');
                        }}
                        aria-label="Course options"
                    >
                        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Course Content */}
            <div className="p-4">
                <h3 className="text-sm font-medium text-gray-900 mb-2 line-clamp-2 group-hover:text-red-600 transition-colors">
                    {course.name}
                </h3>
                <p className="text-xs text-gray-500 mb-3 font-mono">
                    {course.code}
                </p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                    <span className="truncate">
                        {course.semester || '2025-2026 ODD SEMESTER'}
                    </span>
                    <div className="flex items-center space-x-1">
                        <span className="text-gray-400">•</span>
                        <span className="text-gray-400">{course.credits || 3} credits</span>
                    </div>
                </div>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
        </div>
    );
};

export default CourseCard;
