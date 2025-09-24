import React, { useState, useEffect } from 'react';
import { Clock, BookOpen, Download, Upload, CheckCircle } from 'lucide-react';
import { recentActivities } from '../data/mockData.jsx';

const RecentActivities = () => {
    const [activities, setActivities] = useState(recentActivities);

    useEffect(() => {
        // Load activities from localStorage if available
        const saved = localStorage.getItem('recentActivities');
        if (saved) {
            setActivities(JSON.parse(saved));
        }
    }, []);

    const getActivityIcon = (type) => {
        switch (type) {
            case 'assignment':
                return <Upload className="h-4 w-4 text-green-600" />;
            case 'quiz':
                return <CheckCircle className="h-4 w-4 text-blue-600" />;
            case 'material':
                return <Download className="h-4 w-4 text-purple-600" />;
            default:
                return <BookOpen className="h-4 w-4 text-gray-600" />;
        }
    };

    const getActivityColor = (type) => {
        switch (type) {
            case 'assignment':
                return 'bg-green-50 border-green-200';
            case 'quiz':
                return 'bg-blue-50 border-blue-200';
            case 'material':
                return 'bg-purple-50 border-purple-200';
            default:
                return 'bg-gray-50 border-gray-200';
        }
    };

    const formatTimeAgo = (timestamp) => {
        const now = new Date();
        const activityTime = new Date(timestamp);
        const diffInHours = Math.floor((now - activityTime) / (1000 * 60 * 60));

        if (diffInHours < 1) return 'Just now';
        if (diffInHours < 24) return `${diffInHours}h ago`;
        const diffInDays = Math.floor(diffInHours / 24);
        if (diffInDays < 7) return `${diffInDays}d ago`;
        return activityTime.toLocaleDateString();
    };

    return (
        <div className="card">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Clock className="h-5 w-5 mr-2" />
                    Recent Activities
                </h2>
            </div>

            <div className="space-y-3">
                {activities.length > 0 ? (
                    activities.map((activity) => (
                        <div
                            key={activity.id}
                            className={`flex items-start space-x-3 p-3 rounded-lg border ${getActivityColor(activity.type)}`}
                        >
                            <div className="flex-shrink-0 mt-0.5">
                                {getActivityIcon(activity.type)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-gray-900">
                                    {activity.title}
                                </p>
                                <p className="text-xs text-gray-600 mt-1">
                                    {activity.course}
                                </p>
                                <p className="text-xs text-gray-500 mt-1">
                                    {formatTimeAgo(activity.timestamp)}
                                </p>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="text-center py-6">
                        <Clock className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-gray-500 text-sm">No recent activities</p>
                    </div>
                )}
            </div>

            {activities.length > 0 && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <button className="w-full text-sm text-primary-600 hover:text-primary-700 font-medium">
                        View all activities
                    </button>
                </div>
            )}
        </div>
    );
};

export default RecentActivities;
