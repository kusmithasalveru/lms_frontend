// Mock data for the LMS portal
export const studentInfo = {
    name: "John Doe",
    id: "2300000001",
    email: "student@university.edu",
    department: "Computer Science Engineering",
    semester: "5th Semester",
    academicYear: "2025-2026"
};

export const courses = [
    {
        id: 1,
        name: "PROBABILITY & STATISTICS",
        code: "CS-2301",
        instructor: "Dr. Sarah Johnson",
        credits: 3,
        semester: "2025-2026 ODD SEMESTER",
        color: "bg-red-500",
        assignments: [
            {
                id: 1,
                title: "ALM-6 ON CO-3",
                dueDate: "2025-10-15",
                status: "pending",
                description: "Assignment on Probability distributions and their applications",
                maxMarks: 25
            },
            {
                id: 2,
                title: "ALM-7 ON CO-4",
                dueDate: "2025-11-20",
                status: "pending",
                description: "Assignment on Queueing theory and Markov chains",
                maxMarks: 30
            }
        ],
        quizzes: [
            {
                id: 1,
                title: "Quiz-1: Basic Probability",
                dueDate: "2025-10-08",
                status: "open",
                duration: 30,
                maxMarks: 20
            }
        ],
        materials: [
            {
                id: 1,
                title: "Probability Theory Notes",
                type: "pdf",
                url: "#",
                size: "2.5 MB"
            },
            {
                id: 2,
                title: "Queueing Theory Slides",
                type: "pdf",
                url: "#",
                size: "1.8 MB"
            }
        ]
    },
    {
        id: 2,
        name: "SOFTWARE VERIFICATION AND VALIDATION",
        code: "SOFT-23SM03101A",
        instructor: "Dr. Priya Sharma",
        credits: 4,
        semester: "2025-2026 ODD SEMESTER",
        color: "bg-green-500",
        assignments: [
            {
                id: 3,
                title: "SVA-ADVANCED-ALM-CO3",
                dueDate: "2025-09-30",
                status: "submitted",
                description: "Advanced Software Verification Assignment",
                maxMarks: 35
            }
        ],
        quizzes: [
            {
                id: 2,
                title: "Unit Testing Quiz",
                dueDate: "2025-10-12",
                status: "open",
                duration: 45,
                maxMarks: 25
            }
        ],
        materials: [
            {
                id: 3,
                title: "Testing Methodologies",
                type: "pdf",
                url: "#",
                size: "3.2 MB"
            }
        ]
    },
    {
        id: 3,
        name: "CICD DEVOPS",
        code: "CICD-23CS2001",
        instructor: "Dr. Amit Patel",
        credits: 3,
        semester: "2025-2026 ODD SEMESTER",
        color: "bg-purple-500",
        assignments: [
            {
                id: 4,
                title: "Docker Containerization Lab",
                dueDate: "2025-11-05",
                status: "pending",
                description: "Create and deploy Docker containers for web applications",
                maxMarks: 40
            }
        ],
        quizzes: [],
        materials: [
            {
                id: 4,
                title: "Docker Fundamentals",
                type: "pdf",
                url: "#",
                size: "4.1 MB"
            },
            {
                id: 5,
                title: "Jenkins Pipeline Guide",
                type: "pdf",
                url: "#",
                size: "2.9 MB"
            }
        ]
    },
    {
        id: 4,
        name: "COMPILER DESIGN",
        code: "COMP-23CS2002",
        instructor: "Dr. Suresh Reddy",
        credits: 4,
        semester: "2025-2026 ODD SEMESTER",
        color: "bg-orange-500",
        assignments: [
            {
                id: 5,
                title: "Lexical Analyzer Implementation",
                dueDate: "2025-12-10",
                status: "pending",
                description: "Implement a lexical analyzer for a subset of C language",
                maxMarks: 50
            }
        ],
        quizzes: [
            {
                id: 3,
                title: "Parsing Techniques Quiz",
                dueDate: "2025-11-25",
                status: "open",
                duration: 60,
                maxMarks: 30
            }
        ],
        materials: [
            {
                id: 6,
                title: "Compiler Construction Principles",
                type: "pdf",
                url: "#",
                size: "5.2 MB"
            }
        ]
    },
    {
        id: 5,
        name: "MACHINE LEARNING",
        code: "ML-23CS2003",
        instructor: "Dr. Neha Gupta",
        credits: 3,
        semester: "2025-2026 ODD SEMESTER",
        color: "bg-pink-500",
        assignments: [
            {
                id: 6,
                title: "Linear Regression Project",
                dueDate: "2025-11-15",
                status: "pending",
                description: "Implement linear regression from scratch using Python",
                maxMarks: 45
            }
        ],
        quizzes: [
            {
                id: 4,
                title: "Supervised Learning Quiz",
                dueDate: "2025-10-30",
                status: "open",
                duration: 40,
                maxMarks: 25
            }
        ],
        materials: [
            {
                id: 7,
                title: "Introduction to Machine Learning",
                type: "pdf",
                url: "#",
                size: "6.8 MB"
            }
        ]
    }
];

export const recentActivities = [
    {
        id: 1,
        type: "assignment",
        title: "Submitted ALM-6 ON CO-3",
        course: "Probability, Statistics & Queueing Theory",
        timestamp: "2025-09-28T10:30:00Z"
    },
    {
        id: 2,
        type: "quiz",
        title: "Attempted Unit Testing Quiz",
        course: "Software Verification and Validation",
        timestamp: "2025-09-27T14:20:00Z"
    },
    {
        id: 3,
        type: "material",
        title: "Downloaded Docker Fundamentals",
        course: "CICD DevOps",
        timestamp: "2025-09-26T16:45:00Z"
    }
];

export const announcements = [
    {
        id: 1,
        title: "Mid-term Examination Schedule",
        content: "The mid-term examination schedule has been published. Check your course dashboard for details.",
        date: "2025-09-25",
        priority: "high"
    },
    {
        id: 2,
        title: "Assignment Submission Guidelines",
        content: "Please ensure all assignments are submitted in PDF format with proper formatting and citations.",
        date: "2025-09-20",
        priority: "medium"
    },
    {
        id: 3,
        title: "Library Resources Available",
        content: "Access to additional e-books and research papers is now available through the digital library portal.",
        date: "2025-09-18",
        priority: "low"
    }
];

export const calendarEvents = [
    {
        id: 1,
        title: "ALM-6 ON CO-3 Due",
        date: "2025-10-15",
        type: "assignment",
        course: "Probability, Statistics & Queueing Theory",
        color: "bg-blue-500"
    },
    {
        id: 2,
        title: "Unit Testing Quiz",
        date: "2025-10-12",
        type: "quiz",
        course: "Software Verification and Validation",
        color: "bg-green-500"
    },
    {
        id: 3,
        title: "Docker Containerization Lab Due",
        date: "2025-11-05",
        type: "assignment",
        course: "CICD DevOps",
        color: "bg-purple-500"
    },
    {
        id: 4,
        title: "Mid-term Examinations",
        date: "2025-11-15",
        type: "exam",
        course: "All Courses",
        color: "bg-red-500"
    },
    {
        id: 5,
        title: "Linear Regression Project Due",
        date: "2025-11-15",
        type: "assignment",
        course: "Machine Learning",
        color: "bg-pink-500"
    },
    {
        id: 6,
        title: "Parsing Techniques Quiz",
        date: "2025-11-25",
        type: "quiz",
        course: "Compiler Design",
        color: "bg-orange-500"
    },
    {
        id: 7,
        title: "ALM-7 ON CO-4 Due",
        date: "2025-11-20",
        type: "assignment",
        course: "Probability, Statistics & Queueing Theory",
        color: "bg-blue-500"
    },
    {
        id: 8,
        title: "Lexical Analyzer Implementation Due",
        date: "2025-12-10",
        type: "assignment",
        course: "Compiler Design",
        color: "bg-orange-500"
    }
];

