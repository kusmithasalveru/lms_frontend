import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MyCourses from './pages/MyCourses.jsx';
import Help from './pages/Help.jsx';
import Profile from './pages/Profile.jsx';
import CourseDetail from './pages/CourseDetail.jsx';
import './App.css';

const AppContent = () => {
    const { user, isLoading, login } = useAuth();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <div className="text-center space-y-4 animate-fade-in">
                    <div className="relative w-16 h-16 mx-auto">
                        <div className="absolute inset-0 border-4 border-primary-200 rounded-full animate-[spin_1.5s_linear_infinite]"></div>
                        <div className="absolute inset-[6px] border-4 border-primary-400 rounded-full animate-[spin_1.2s_linear_infinite]"></div>
                        <div className="absolute inset-[12px] border-4 border-primary-600 rounded-full animate-[spin_0.9s_linear_infinite]"></div>
                    </div>
                    <p className="text-gray-600 font-medium animate-bounce-soft">Loading your workspace...</p>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center p-4">
                <div className="w-full max-w-md animate-slide-up">
                    <Login onLogin={login} />
                </div>
            </div>
        );
    }

    return (
        <Layout>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/courses" element={<MyCourses />} />
                <Route path="/course/:courseId" element={<CourseDetail />} />
                <Route path="/help" element={<Help />} />
                <Route path="/profile" element={<Profile />} />
            </Routes>
        </Layout>
    );
};

function App() {
    return (
        <AuthProvider>
            <Router>
                <div className="App">
                    <AppContent />
                </div>
            </Router>
        </AuthProvider>
    );
}

export default App;
