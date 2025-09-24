# Learning Management System (LMS) Portal

A comprehensive React-based Learning Management System similar to KL University's portal, built with modern web technologies and responsive design.

## 🚀 Features

### Dashboard
- **Student Information Display**: Shows student name, ID, and academic details
- **Quick Stats**: Total courses, pending assignments, completed work, and upcoming deadlines
- **Timeline View**: Upcoming assignments and quizzes with due dates
- **Recent Activities**: Track recent submissions and downloads
- **Calendar Integration**: Monthly view with color-coded events
- **Announcements**: Important updates and notifications

### Course Management
- **Course Cards**: Visual representation of all enrolled courses
- **Progress Tracking**: Visual progress bars for each course
- **Course Details**: Detailed view with assignments, quizzes, and materials
- **Search & Filter**: Find courses quickly with search functionality

### Assignment Handling
- **Interactive Cards**: Assignment details with due dates and status
- **File Upload**: Drag-and-drop file submission with progress indicators
- **Status Tracking**: Pending, submitted, and overdue status indicators
- **Deadline Countdown**: Real-time countdown to assignment deadlines

### Quiz System
- **Quiz Attempts**: One-click quiz access with time limits
- **Status Management**: Open, completed, and expired quiz states
- **Duration Tracking**: Visual time remaining indicators

### Calendar Integration
- **Monthly View**: Full calendar with event highlighting
- **Event Categories**: Color-coded assignments, quizzes, and exams
- **Next Event**: Quick preview of upcoming deadlines
- **Navigation**: Easy month-to-month navigation

### Responsive Design
- **Mobile-First**: Optimized for all device sizes
- **Collapsible Sidebar**: Space-efficient navigation on mobile
- **Touch-Friendly**: Large buttons and touch targets
- **Professional UI**: Clean, modern design with blue/white color scheme

## 🛠️ Technology Stack

- **React 18**: Modern React with hooks and functional components
- **React Router DOM**: Client-side routing and navigation
- **Tailwind CSS**: Utility-first CSS framework for styling
- **Lucide React**: Beautiful, customizable icons
- **date-fns**: Modern JavaScript date utility library
- **Local Storage**: Persistent data storage for user preferences

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd lms-portal
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the application.

## 🏗️ Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Header.jsx       # Top navigation bar
│   ├── Sidebar.jsx      # Navigation sidebar
│   ├── Layout.jsx       # Main layout wrapper
│   ├── AssignmentCard.jsx    # Assignment display component
│   ├── QuizCard.jsx     # Quiz display component
│   ├── CalendarComponent.jsx # Calendar widget
│   └── RecentActivities.jsx  # Activity feed component
├── pages/               # Main application pages
│   ├── Dashboard.jsx    # Main dashboard page
│   ├── MyCourses.jsx   # Course management page
│   └── Help.jsx        # Help and support page
├── data/               # Mock data and constants
│   └── mockData.js     # Sample data for courses, assignments, etc.
├── App.jsx             # Main application component
├── App.css             # Global styles and animations
├── index.js            # Application entry point
└── index.css           # Tailwind CSS imports
```

## 🎨 Design System

### Color Palette
- **Primary Blue**: #3b82f6 (Primary actions and highlights)
- **Secondary Gray**: #64748b (Text and borders)
- **Success Green**: #10b981 (Completed items)
- **Warning Yellow**: #f59e0b (Due soon items)
- **Error Red**: #ef4444 (Overdue items)

### Typography
- **Font Family**: Inter (Google Fonts)
- **Headings**: Font weights 600-700
- **Body Text**: Font weight 400
- **Captions**: Font weight 500

### Components
- **Cards**: Rounded corners, subtle shadows, hover effects
- **Buttons**: Primary (blue), Secondary (gray), with hover states
- **Forms**: Clean inputs with focus states
- **Navigation**: Collapsible sidebar with active states

## 📱 Responsive Breakpoints

- **Mobile**: < 768px (Single column, collapsible sidebar)
- **Tablet**: 768px - 1024px (Two column layout)
- **Desktop**: > 1024px (Full three-column layout)

## 🔧 Customization

### Adding New Courses
Edit `src/data/mockData.js` to add new courses:

```javascript
{
  id: 6,
  name: "NEW COURSE NAME",
  code: "CODE-23XX0000",
  instructor: "Dr. Instructor Name",
  credits: 3,
  semester: "2025-2026 ODD SEMESTER",
  color: "bg-indigo-500",
  assignments: [...],
  quizzes: [...],
  materials: [...]
}
```

### Styling Customization
Modify `tailwind.config.js` to customize colors, fonts, and spacing:

```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your custom color palette
      }
    }
  }
}
```

## 🚀 Available Scripts

- `npm start`: Runs the app in development mode
- `npm build`: Builds the app for production
- `npm test`: Launches the test runner
- `npm eject`: Ejects from Create React App (one-way operation)

## 📋 Sample Data

The application includes comprehensive mock data for:

- **5 Sample Courses**: Various subjects with different instructors
- **Multiple Assignments**: With different due dates and statuses
- **Quiz System**: Open and completed quizzes
- **Study Materials**: PDF downloads and resources
- **Calendar Events**: Color-coded deadlines and exams
- **Recent Activities**: User interaction history
- **Announcements**: Important updates and notifications

## 🔮 Future Enhancements

- **Real API Integration**: Replace mock data with actual backend
- **User Authentication**: Login/logout functionality
- **File Upload**: Actual file upload to server
- **Real-time Notifications**: WebSocket integration
- **Grade Book**: Student grade tracking
- **Discussion Forums**: Course communication
- **Mobile App**: React Native version

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👥 Support

For support and questions:
- Email: support@kluniversity.in
- Phone: +91-XXX-XXXX-XXXX
- Live Chat: Available in the Help section

---

**Built with ❤️ for KL University Students**

