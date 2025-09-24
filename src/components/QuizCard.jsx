import React, { useState } from 'react';
import { format, differenceInDays } from 'date-fns';
import { Calendar, Clock, Play, CheckCircle } from 'lucide-react';

const QuizCard = ({ quiz }) => {
    const [isAttempting, setIsAttempting] = useState(false);
    const [isCompleted, setIsCompleted] = useState(false);

    const dueDate = new Date(quiz.dueDate);
    const daysLeft = differenceInDays(dueDate, new Date());
    const isOverdue = daysLeft < 0;
    const isDueSoon = daysLeft <= 3 && daysLeft >= 0;

    const handleAttempt = async () => {
        setIsAttempting(true);
        // Simulate quiz attempt
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsCompleted(true);
        setIsAttempting(false);
    };

    const getStatusColor = () => {
        if (isCompleted) return 'bg-green-100 text-green-800';
        if (isOverdue) return 'bg-red-100 text-red-800';
        if (isDueSoon) return 'bg-yellow-100 text-yellow-800';
        return 'bg-blue-100 text-blue-800';
    };

    const getStatusText = () => {
        if (isCompleted) return 'Completed';
        if (isOverdue) return 'Expired';
        if (isDueSoon) return 'Due Soon';
        return 'Open';
    };

    return (
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{quiz.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{quiz.course}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor()}`}>
                    {getStatusText()}
                </span>
            </div>

            <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        <span>Due: {format(dueDate, 'MMM dd, yyyy')}</span>
                    </div>
                    <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span>{quiz.duration} minutes</span>
                    </div>
                </div>
                <div className="flex items-center">
                    <span className="text-gray-500">Max Marks: {quiz.maxMarks}</span>
                </div>
            </div>

            {!isCompleted && !isOverdue && (
                <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-600">
                        {isDueSoon ? (
                            <span className="text-yellow-600 font-medium">
                                {daysLeft} days left to attempt
                            </span>
                        ) : (
                            <span className="text-gray-600">
                                {daysLeft} days left to attempt
                            </span>
                        )}
                    </div>
                    <button
                        onClick={handleAttempt}
                        disabled={isAttempting}
                        className="btn-primary text-sm py-2 px-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center"
                    >
                        {isAttempting ? (
                            <div className="flex items-center">
                                <div className="spinner mr-2"></div>
                                Starting...
                            </div>
                        ) : (
                            <>
                                <Play className="h-4 w-4 mr-1" />
                                ATTEMPT QUIZ
                            </>
                        )}
                    </button>
                </div>
            )}

            {isCompleted && (
                <div className="flex items-center justify-center py-2 text-green-600">
                    <CheckCircle className="h-4 w-4 mr-2" />
                    <span className="text-sm font-medium">Quiz completed successfully</span>
                </div>
            )}

            {isOverdue && (
                <div className="flex items-center justify-center py-2 text-red-600">
                    <span className="text-sm font-medium">Quiz has expired</span>
                </div>
            )}
        </div>
    );
};

export default QuizCard;
