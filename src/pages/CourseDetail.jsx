import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, FileText, Calendar, Clock, Upload, Download, CheckCircle } from 'lucide-react';
import { courses } from '../data/mockData.jsx';

const CourseDetail = () => {
    const { courseId } = useParams();
    const navigate = useNavigate();
    const [selectedTab, setSelectedTab] = useState('assignments');

    const course = courses.find(c => c.id === parseInt(courseId));

    if (!course) {
        return (
            <div className="max-w-7xl mx-auto p-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Course not found</h1>
                    <button
                        onClick={() => navigate('/courses')}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
                    >
                        Back to Courses
                    </button>
                </div>
            </div>
        );
    }

    const tabs = [
        { id: 'assignments', name: 'Assignments', icon: FileText },
        { id: 'quizzes', name: 'Quizzes', icon: CheckCircle },
        { id: 'materials', name: 'Study Materials', icon: Download }
    ];

    const renderAssignments = () => (
        <div className="space-y-4">
            {course.assignments.map((assignment) => (
                <div key={assignment.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{assignment.title}</h3>
                            <p className="text-gray-600 mb-2">{assignment.description}</p>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center">
                                    <FileText className="h-4 w-4 mr-1" />
                                    <span>{assignment.maxMarks} marks</span>
                                </div>
                                <div className="flex items-center">
                                    <Clock className="h-4 w-4 mr-1" />
                                    <span className={assignment.status === 'pending' ? 'text-orange-600' : 'text-green-600'}>
                                        {assignment.status === 'pending' ? 'Pending' : 'Submitted'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Status: <span className={`font-medium ${assignment.status === 'pending' ? 'text-orange-600' : 'text-green-600'}`}>
                                {assignment.status === 'pending' ? 'Not Submitted' : 'Submitted'}
                            </span>
                        </div>
                        <button
                            onClick={() => {
                                const fileInput = document.createElement('input');
                                fileInput.type = 'file';
                                fileInput.accept = '.pdf,.doc,.docx,.txt';
                                fileInput.onchange = (e) => {
                                    const file = e.target.files[0];
                                    if (file) {
                                        alert(`Assignment: ${assignment.title}\nFile: ${file.name}\nSize: ${(file.size / 1024 / 1024).toFixed(2)} MB\n\nSubmitted successfully!`);
                                    }
                                };
                                fileInput.click();
                            }}
                            className={`px-4 py-2 rounded text-sm font-medium ${assignment.status === 'pending'
                                    ? 'bg-blue-600 hover:bg-blue-700 text-white'
                                    : 'bg-green-100 text-green-800'
                                }`}
                        >
                            {assignment.status === 'pending' ? 'SUBMIT ASSIGNMENT' : 'VIEW SUBMISSION'}
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderQuizzes = () => (
        <div className="space-y-4">
            {course.quizzes.map((quiz) => (
                <div key={quiz.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{quiz.title}</h3>
                            <div className="flex items-center space-x-4 text-sm text-gray-500">
                                <div className="flex items-center">
                                    <Calendar className="h-4 w-4 mr-1" />
                                    <span>Due: {new Date(quiz.dueDate).toLocaleDateString()}</span>
                                </div>
                                <div className="flex items-center">
                                    <Clock className="h-4 w-4 mr-1" />
                                    <span>{quiz.duration} minutes</span>
                                </div>
                                <div className="flex items-center">
                                    <FileText className="h-4 w-4 mr-1" />
                                    <span>{quiz.maxMarks} marks</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center justify-between">
                        <div className="text-sm text-gray-500">
                            Status: <span className="font-medium text-blue-600">Open</span>
                        </div>
                        <button
                            onClick={() => alert(`Starting quiz: ${quiz.title}\nDuration: ${quiz.duration} minutes\nMarks: ${quiz.maxMarks}`)}
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded text-sm font-medium"
                        >
                            ATTEMPT QUIZ
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );

    const renderMaterials = () => (
        <div className="space-y-4">
            {course.materials.map((material) => (
                <div key={material.id} className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <Download className="h-6 w-6 text-blue-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-semibold text-gray-900">{material.title}</h3>
                                <p className="text-sm text-gray-500">{material.type.toUpperCase()} • {material.size}</p>
                            </div>
                        </div>
                        <button
                            onClick={() => alert(`Downloading: ${material.title}\nType: ${material.type}\nSize: ${material.size}`)}
                            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded text-sm font-medium"
                        >
                            DOWNLOAD
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto p-6">
            {/* Breadcrumbs */}
            <div className="mb-4">
                <nav className="text-sm text-gray-600">
                    <span>Dashboard</span>
                    <span className="mx-2">›</span>
                    <span>My courses</span>
                    <span className="mx-2">›</span>
                    <span className="text-gray-900">{course.name}</span>
                </nav>
            </div>

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-4">
                    <button
                        onClick={() => navigate('/courses')}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <ArrowLeft className="h-5 w-5 text-gray-600" />
                    </button>
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{course.name}</h1>
                        <p className="text-gray-600">{course.code} • {course.instructor} • {course.credits} Credits</p>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-gray-200 mb-6">
                <nav className="-mb-px flex space-x-8">
                    {tabs.map((tab) => {
                        const Icon = tab.icon;
                        return (
                            <button
                                key={tab.id}
                                onClick={() => setSelectedTab(tab.id)}
                                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${selectedTab === tab.id
                                        ? 'border-blue-500 text-blue-600'
                                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                                    }`}
                            >
                                <Icon className="h-5 w-5" />
                                <span>{tab.name}</span>
                            </button>
                        );
                    })}
                </nav>
            </div>

            {/* Content */}
            <div>
                {selectedTab === 'assignments' && renderAssignments()}
                {selectedTab === 'quizzes' && renderQuizzes()}
                {selectedTab === 'materials' && renderMaterials()}
            </div>
        </div>
    );
};

export default CourseDetail;

