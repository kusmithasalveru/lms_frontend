import React, { useState } from 'react';
import { format, differenceInDays } from 'date-fns';
import { Calendar, Upload, Clock, FileText, X, CheckCircle, Eye } from 'lucide-react';

const AssignmentCard = ({ assignment }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(assignment.status === 'submitted');
    const [selectedFile, setSelectedFile] = useState(null);
    const [showFilePreview, setShowFilePreview] = useState(false);
    const [submittedFile, setSubmittedFile] = useState(null);

    const dueDate = new Date(assignment.dueDate);
    const daysLeft = differenceInDays(dueDate, new Date());
    const isOverdue = daysLeft < 0;
    const isDueSoon = daysLeft <= 3 && daysLeft >= 0;

    const handleFileSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
        }
    };

    const handleSubmit = async () => {
        if (!selectedFile) {
            alert('Please select a file to upload');
            return;
        }
        
        setIsSubmitting(true);
        // Simulate file upload
        await new Promise(resolve => setTimeout(resolve, 2000));
        setSubmittedFile(selectedFile);
        setIsSubmitted(true);
        setIsSubmitting(false);
        setSelectedFile(null);
    };

    const handleRemoveFile = () => {
        setSelectedFile(null);
    };

    const getStatusColor = () => {
        if (isSubmitted) return 'bg-green-100 text-green-800';
        if (isOverdue) return 'bg-red-100 text-red-800';
        if (isDueSoon) return 'bg-yellow-100 text-yellow-800';
        return 'bg-gray-100 text-gray-800';
    };

    const getStatusText = () => {
        if (isSubmitted) return 'Submitted';
        if (isOverdue) return 'Overdue';
        if (isDueSoon) return 'Due Soon';
        return 'Pending';
    };

    return (
        <div className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">{assignment.title}</h3>
                    <p className="text-sm text-gray-600 mb-2">{assignment.course}</p>
                    {assignment.description && (
                        <p className="text-xs text-gray-500 mb-2">{assignment.description}</p>
                    )}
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
                        <FileText className="h-4 w-4 mr-1" />
                        <span>{assignment.maxMarks} marks</span>
                    </div>
                </div>
                {!isSubmitted && (
                    <div className="flex items-center">
                        <Clock className="h-4 w-4 mr-1" />
                        <span className={isOverdue ? 'text-red-600' : isDueSoon ? 'text-yellow-600' : 'text-gray-600'}>
                            {isOverdue ? `${Math.abs(daysLeft)} days overdue` :
                                isDueSoon ? `${daysLeft} days left` :
                                    `${daysLeft} days left`}
                        </span>
                    </div>
                )}
            </div>

      {!isSubmitted && (
        <div className="space-y-4">
          {/* File Upload Area */}
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              id={`file-${assignment.id}`}
              className="hidden"
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleFileSelect}
            />
            <label
              htmlFor={`file-${assignment.id}`}
              className="cursor-pointer flex flex-col items-center"
            >
              <Upload className="h-12 w-12 text-gray-400 mb-4" />
              <p className="text-lg font-medium text-gray-600 mb-2">
                {selectedFile ? selectedFile.name : 'Click to upload or drag and drop'}
              </p>
              <p className="text-sm text-gray-500">
                PDF, DOC, DOCX, TXT (Max 5MB)
              </p>
            </label>
          </div>

          {/* Selected File Preview */}
          {selectedFile && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <FileText className="h-8 w-8 text-blue-600" />
                  <div>
                    <p className="font-medium text-blue-900">{selectedFile.name}</p>
                    <p className="text-sm text-blue-600">
                      {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
                <button
                  onClick={handleRemoveFile}
                  className="text-red-500 hover:text-red-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex justify-end">
            <button
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedFile}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center shadow-lg hover:shadow-xl"
            >
              {isSubmitting ? (
                <div className="flex items-center">
                  <div className="spinner mr-2"></div>
                  Submitting...
                </div>
              ) : (
                <>
                  <Upload className="h-5 w-5 mr-2" />
                  ADD SUBMISSION
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {isSubmitted && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600" />
              <div>
                <p className="font-medium text-green-900">Assignment submitted successfully!</p>
                <p className="text-sm text-green-600">
                  File: {submittedFile?.name} ({(submittedFile?.size / 1024 / 1024).toFixed(2)} MB)
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowFilePreview(!showFilePreview)}
              className="text-green-600 hover:text-green-700 flex items-center"
            >
              <Eye className="h-5 w-5 mr-1" />
              View
            </button>
          </div>
        </div>
      )}
        </div>
    );
};

export default AssignmentCard;
