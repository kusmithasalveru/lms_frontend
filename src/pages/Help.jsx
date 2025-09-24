import React, { useState } from 'react';
import { Search, HelpCircle, Mail, Phone, MessageCircle, FileText, Video, Download } from 'lucide-react';

const Help = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const faqCategories = [
        {
            id: 'general',
            name: 'General',
            icon: HelpCircle,
            questions: [
                {
                    question: 'How do I access my courses?',
                    answer: 'You can access your courses by clicking on "My Courses" in the navigation sidebar or by going to the Dashboard and clicking on any course card.'
                },
                {
                    question: 'How do I submit assignments?',
                    answer: 'To submit an assignment, go to the assignment card, click "Choose File" to select your file, then click "ADD SUBMISSION" to upload it.'
                },
                {
                    question: 'How do I take quizzes?',
                    answer: 'Click on "ATTEMPT QUIZ" on any open quiz card. Make sure you have enough time to complete the quiz before the due date.'
                }
            ]
        },
        {
            id: 'assignments',
            name: 'Assignments',
            icon: FileText,
            questions: [
                {
                    question: 'What file formats are accepted for assignments?',
                    answer: 'We accept PDF, DOC, and DOCX files for assignment submissions. Please ensure your file is not corrupted and is readable.'
                },
                {
                    question: 'Can I resubmit an assignment?',
                    answer: 'Yes, you can resubmit assignments before the due date. However, only the latest submission will be considered for grading.'
                },
                {
                    question: 'What happens if I miss a deadline?',
                    answer: 'Late submissions may be accepted at the instructor\'s discretion. Contact your instructor directly for late submission policies.'
                }
            ]
        },
        {
            id: 'technical',
            name: 'Technical Support',
            icon: Video,
            questions: [
                {
                    question: 'I can\'t upload files. What should I do?',
                    answer: 'Check your internet connection and file size. If the problem persists, try using a different browser or contact technical support.'
                },
                {
                    question: 'The calendar is not showing my events correctly.',
                    answer: 'Try refreshing the page or clearing your browser cache. If the issue continues, contact technical support.'
                },
                {
                    question: 'I\'m having trouble accessing the portal on mobile.',
                    answer: 'Make sure you\'re using a supported browser (Chrome, Safari, Firefox) and that JavaScript is enabled.'
                }
            ]
        }
    ];

    const contactMethods = [
        {
            name: 'Email Support',
            description: 'Get help via email within 24 hours',
            icon: Mail,
            contact: 'support@kluniversity.in',
            action: 'Send Email'
        },
        {
            name: 'Phone Support',
            description: 'Call us for immediate assistance',
            icon: Phone,
            contact: '+91-XXX-XXXX-XXXX',
            action: 'Call Now'
        },
        {
            name: 'Live Chat',
            description: 'Chat with our support team',
            icon: MessageCircle,
            contact: 'Available 9 AM - 6 PM',
            action: 'Start Chat'
        }
    ];

    const resources = [
        {
            title: 'Student User Guide',
            description: 'Complete guide to using the LMS portal',
            icon: FileText,
            type: 'PDF',
            size: '2.5 MB'
        },
        {
            title: 'Video Tutorials',
            description: 'Step-by-step video instructions',
            icon: Video,
            type: 'Video Series',
            size: '15 videos'
        },
        {
            title: 'Technical Requirements',
            description: 'System requirements and browser compatibility',
            icon: Download,
            type: 'PDF',
            size: '1.2 MB'
        }
    ];

    const filteredCategories = faqCategories.filter(category =>
        selectedCategory === 'all' || category.id === selectedCategory
    );

    const filteredQuestions = filteredCategories.flatMap(category =>
        category.questions.filter(q =>
            q.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
            q.answer.toLowerCase().includes(searchTerm.toLowerCase())
        )
    );

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="text-center">
                <h1 className="text-3xl font-bold text-gray-900 mb-4">Help & Support</h1>
                <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                    Find answers to your questions and get the support you need to succeed in your courses.
                </p>
            </div>

            {/* Search */}
            <div className="max-w-2xl mx-auto">
                <div className="relative">
                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                        type="text"
                        placeholder="Search for help topics..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent text-lg"
                    />
                </div>
            </div>

            {/* Quick Contact */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {contactMethods.map((method, index) => {
                    const Icon = method.icon;
                    return (
                        <div key={index} className="card text-center hover:shadow-lg transition-shadow">
                            <div className="flex justify-center mb-4">
                                <div className="p-3 bg-primary-100 rounded-full">
                                    <Icon className="h-6 w-6 text-primary-600" />
                                </div>
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">{method.name}</h3>
                            <p className="text-gray-600 mb-3">{method.description}</p>
                            <p className="text-sm text-gray-500 mb-4">{method.contact}</p>
                            <button className="btn-primary w-full">
                                {method.action}
                            </button>
                        </div>
                    );
                })}
            </div>

            {/* FAQ Categories */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>

                {/* Category Filter */}
                <div className="flex flex-wrap gap-2 mb-6">
                    <button
                        onClick={() => setSelectedCategory('all')}
                        className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === 'all'
                                ? 'bg-primary-600 text-white'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        All Categories
                    </button>
                    {faqCategories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <button
                                key={category.id}
                                onClick={() => setSelectedCategory(category.id)}
                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center ${selectedCategory === category.id
                                        ? 'bg-primary-600 text-white'
                                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                    }`}
                            >
                                <Icon className="h-4 w-4 mr-2" />
                                {category.name}
                            </button>
                        );
                    })}
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {filteredQuestions.length > 0 ? (
                        filteredQuestions.map((faq, index) => (
                            <FAQItem key={index} question={faq.question} answer={faq.answer} />
                        ))
                    ) : (
                        <div className="text-center py-8">
                            <HelpCircle className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-500">No questions found matching your search.</p>
                        </div>
                    )}
                </div>
            </div>

            {/* Resources */}
            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Helpful Resources</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {resources.map((resource, index) => {
                        const Icon = resource.icon;
                        return (
                            <div key={index} className="card hover:shadow-lg transition-shadow cursor-pointer">
                                <div className="flex items-start space-x-4">
                                    <div className="flex-shrink-0">
                                        <div className="p-3 bg-gray-100 rounded-lg">
                                            <Icon className="h-6 w-6 text-gray-600" />
                                        </div>
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="font-semibold text-gray-900 mb-1">{resource.title}</h3>
                                        <p className="text-sm text-gray-600 mb-2">{resource.description}</p>
                                        <div className="flex items-center justify-between">
                                            <span className="text-xs text-gray-500">{resource.type}</span>
                                            <span className="text-xs text-gray-500">{resource.size}</span>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full mt-4 btn-secondary text-sm py-2">
                                    Download
                                </button>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

const FAQItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="border border-gray-200 rounded-lg">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-gray-50 transition-colors"
            >
                <span className="font-medium text-gray-900">{question}</span>
                <span className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                    ▼
                </span>
            </button>
            {isOpen && (
                <div className="px-6 pb-4 text-gray-600">
                    {answer}
                </div>
            )}
        </div>
    );
};

export default Help;

