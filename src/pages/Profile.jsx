import React, { useState } from 'react';
import { User, Mail, GraduationCap, Calendar, Edit, Save, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext.jsx';

const Profile = () => {
    const { user } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [editData, setEditData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        department: user?.department || '',
        semester: user?.semester || '',
        academicYear: user?.academicYear || ''
    });

    const handleEdit = () => {
        setIsEditing(true);
    };

    const handleSave = () => {
        // Update the user data in the context
        const updatedUser = {
            ...user,
            name: editData.name,
            email: editData.email,
            department: editData.department,
            semester: editData.semester,
            academicYear: editData.academicYear
        };

        // Update localStorage
        localStorage.setItem('lms_user', JSON.stringify(updatedUser));

        // Force page reload to update the header
        window.location.reload();

        alert('Profile updated successfully!');
        setIsEditing(false);
    };

    const handleCancel = () => {
        setEditData({
            name: user?.name || '',
            email: user?.email || '',
            department: user?.department || '',
            semester: user?.semester || '',
            academicYear: user?.academicYear || ''
        });
        setIsEditing(false);
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    return (
        <div className="max-w-4xl mx-auto p-6">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white mb-8">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-6">
                        <div className="h-24 w-24 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                            <User className="h-12 w-12" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-bold mb-2">Student Profile</h1>
                            <p className="text-blue-100">Manage your personal information and academic details</p>
                        </div>
                    </div>
                    <button
                        onClick={isEditing ? handleSave : handleEdit}
                        className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all ${isEditing
                            ? 'bg-green-500 hover:bg-green-600'
                            : 'bg-white bg-opacity-20 hover:bg-opacity-30'
                            }`}
                    >
                        {isEditing ? (
                            <>
                                <Save className="h-5 w-5" />
                                <span>Save Changes</span>
                            </>
                        ) : (
                            <>
                                <Edit className="h-5 w-5" />
                                <span>Edit Profile</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Profile Information */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Personal Information */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <User className="h-6 w-6 mr-2 text-blue-600" />
                        Personal Information
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Full Name
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="name"
                                    value={editData.name}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            ) : (
                                <p className="text-lg text-gray-900">{user?.name}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Email Address
                            </label>
                            {isEditing ? (
                                <input
                                    type="email"
                                    name="email"
                                    value={editData.email}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            ) : (
                                <p className="text-lg text-gray-900">{user?.email}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Student ID
                            </label>
                            <p className="text-lg text-gray-900 font-mono bg-gray-100 px-4 py-3 rounded-lg">
                                {user?.id}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Academic Information */}
                <div className="bg-white rounded-2xl shadow-lg p-6">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                        <GraduationCap className="h-6 w-6 mr-2 text-purple-600" />
                        Academic Information
                    </h2>

                    <div className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Department
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="department"
                                    value={editData.department}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            ) : (
                                <p className="text-lg text-gray-900">{user?.department}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Current Semester
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="semester"
                                    value={editData.semester}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            ) : (
                                <p className="text-lg text-gray-900">{user?.semester}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Academic Year
                            </label>
                            {isEditing ? (
                                <input
                                    type="text"
                                    name="academicYear"
                                    value={editData.academicYear}
                                    onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            ) : (
                                <p className="text-lg text-gray-900">{user?.academicYear}</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons */}
            {isEditing && (
                <div className="mt-8 flex justify-end space-x-4">
                    <button
                        onClick={handleCancel}
                        className="flex items-center space-x-2 px-6 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 rounded-lg font-medium transition-colors"
                    >
                        <X className="h-5 w-5" />
                        <span>Cancel</span>
                    </button>
                    <button
                        onClick={handleSave}
                        className="flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
                    >
                        <Save className="h-5 w-5" />
                        <span>Save Changes</span>
                    </button>
                </div>
            )}

            {/* Statistics */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-gradient-to-r from-green-500 to-green-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-green-100 text-sm font-medium">Courses Enrolled</p>
                            <p className="text-3xl font-bold">5</p>
                        </div>
                        <GraduationCap className="h-8 w-8 text-green-200" />
                    </div>
                </div>

                <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-blue-100 text-sm font-medium">Assignments Completed</p>
                            <p className="text-3xl font-bold">12</p>
                        </div>
                        <Calendar className="h-8 w-8 text-blue-200" />
                    </div>
                </div>

                <div className="bg-gradient-to-r from-purple-500 to-purple-600 rounded-2xl p-6 text-white">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-purple-100 text-sm font-medium">Overall Progress</p>
                            <p className="text-3xl font-bold">85%</p>
                        </div>
                        <User className="h-8 w-8 text-purple-200" />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
