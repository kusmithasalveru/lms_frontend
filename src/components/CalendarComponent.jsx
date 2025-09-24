import React, { useState } from 'react';
import { format, startOfMonth, endOfMonth, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus, X } from 'lucide-react';
import { calendarEvents } from '../data/mockData.jsx';

const CalendarComponent = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [events, setEvents] = useState(calendarEvents);
    const [showNewEventForm, setShowNewEventForm] = useState(false);
    const [newEvent, setNewEvent] = useState({
        title: '',
        date: '',
        type: 'assignment',
        course: '',
        description: ''
    });
    const [selectedDate, setSelectedDate] = useState(null);

    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const monthDays = eachDayOfInterval({ start: monthStart, end: monthEnd });

    const nextMonth = () => {
        setCurrentDate(addMonths(currentDate, 1));
    };

    const prevMonth = () => {
        setCurrentDate(subMonths(currentDate, 1));
    };

    const getEventsForDate = (date) => {
        return events.filter(event =>
            isSameDay(new Date(event.date), date)
        );
    };

    const handleNewEventChange = (e) => {
        const { name, value } = e.target;
        setNewEvent(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleAddEvent = (e) => {
        e.preventDefault();
        if (newEvent.title && newEvent.date) {
            const eventColor = {
                'assignment': 'bg-blue-500',
                'quiz': 'bg-green-500',
                'exam': 'bg-red-500',
                'meeting': 'bg-purple-500',
                'other': 'bg-gray-500'
            };

            const newEventData = {
                id: Date.now(),
                title: newEvent.title,
                date: newEvent.date,
                type: newEvent.type,
                course: newEvent.course,
                description: newEvent.description,
                color: eventColor[newEvent.type] || 'bg-gray-500'
            };

            setEvents(prev => [...prev, newEventData]);
            setNewEvent({
                title: '',
                date: '',
                type: 'assignment',
                course: '',
                description: ''
            });
            setShowNewEventForm(false);
            setSelectedDate(null);
        }
    };

    const handleDateClick = (date) => {
        setSelectedDate(date);
        setNewEvent(prev => ({
            ...prev,
            date: format(date, 'yyyy-MM-dd')
        }));
        setShowNewEventForm(true);
    };

    const getNextEvent = () => {
        const today = new Date();
        const upcomingEvents = events
            .filter(event => new Date(event.date) >= today)
            .sort((a, b) => new Date(a.date) - new Date(b.date));

        return upcomingEvents[0];
    };

    const nextEvent = getNextEvent();

    return (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 flex items-center">
                    <CalendarIcon className="h-5 w-5 mr-3" />
                    Calendar
                </h2>
                <div className="flex items-center space-x-2">
                    <button
                        onClick={() => setShowNewEventForm(true)}
                        className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-2xl text-sm font-medium transition-colors flex items-center cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                    >
                        <Plus className="h-4 w-4 mr-1" />
                        New Event
                    </button>
                    <div className="flex items-center space-x-1">
                        <button
                            onClick={prevMonth}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            <ChevronLeft className="h-4 w-4" />
                        </button>
                        <button
                            onClick={nextMonth}
                            className="p-2 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                        >
                            <ChevronRight className="h-4 w-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Month/Year Header */}
            <div className="text-center mb-6">
                <h3 className="text-lg font-semibold text-gray-900">
                    {format(currentDate, 'MMMM yyyy')}
                </h3>
            </div>

            {/* Days of week header */}
            <div className="grid grid-cols-7 gap-1 mb-3">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center text-xs font-medium text-gray-500 py-2">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
                {monthDays.map((day, index) => {
                    const events = getEventsForDate(day);
                    const isToday = isSameDay(day, new Date());
                    const isCurrentMonth = isSameMonth(day, currentDate);

                    return (
                        <div
                            key={index}
                            onClick={() => handleDateClick(day)}
                            className={`
                min-h-[80px] p-2 border border-gray-200 rounded-lg
                ${isCurrentMonth ? 'bg-white' : 'bg-gray-50'}
                ${isToday ? 'bg-red-50 border-red-200' : ''}
                hover:bg-gray-50 cursor-pointer transition-colors
              `}
                        >
                            <div className={`text-sm font-medium mb-2 ${isCurrentMonth ? 'text-gray-900' : 'text-gray-400'}`}>
                                {format(day, 'd')}
                            </div>
                            <div className="space-y-1">
                                {events.slice(0, 2).map((event, eventIndex) => (
                                    <div
                                        key={eventIndex}
                                        className={`text-xs px-2 py-1 rounded truncate ${event.color} text-white`}
                                        title={event.title}
                                    >
                                        {event.title}
                                    </div>
                                ))}
                                {events.length > 2 && (
                                    <div className="text-xs text-gray-500 px-1">
                                        +{events.length - 2} more
                                    </div>
                                )}
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Next Event */}
            {nextEvent && (
                <div className="mt-6 p-4 bg-red-50 rounded-lg border border-red-200">
                    <h4 className="text-sm font-medium text-red-900 mb-2">Next Event</h4>
                    <p className="text-sm text-red-700 font-medium">{nextEvent.title}</p>
                    <p className="text-xs text-red-600 mt-1">
                        {format(new Date(nextEvent.date), 'MMM dd, yyyy')}
                    </p>
                </div>
            )}

            {/* Legend */}
            <div className="mt-6 space-y-3">
                <h4 className="text-sm font-medium text-gray-900">Legend</h4>
                <div className="flex flex-wrap gap-3">
                    <div className="flex items-center text-xs">
                        <div className="w-3 h-3 bg-blue-500 rounded mr-2"></div>
                        <span className="text-gray-600">Assignment</span>
                    </div>
                    <div className="flex items-center text-xs">
                        <div className="w-3 h-3 bg-green-500 rounded mr-2"></div>
                        <span className="text-gray-600">Quiz</span>
                    </div>
                    <div className="flex items-center text-xs">
                        <div className="w-3 h-3 bg-red-500 rounded mr-2"></div>
                        <span className="text-gray-600">Exam</span>
                    </div>
                </div>
            </div>

            {/* New Event Form Modal */}
            {showNewEventForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <div className="flex items-center justify-between mb-4">
                            <h3 className="text-lg font-semibold text-gray-900">Add New Event</h3>
                            <button
                                onClick={() => {
                                    setShowNewEventForm(false);
                                    setSelectedDate(null);
                                }}
                                className="text-gray-400 hover:text-gray-600"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        <form onSubmit={handleAddEvent} className="space-y-4">
                            <div className="form-group">
                                <label className="form-label">
                                    Event Title
                                </label>
                                <input
                                    type="text"
                                    name="title"
                                    value={newEvent.title}
                                    onChange={handleNewEventChange}
                                    className="form-input"
                                    placeholder="Enter event title"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Date
                                </label>
                                <input
                                    type="date"
                                    name="date"
                                    value={newEvent.date}
                                    onChange={handleNewEventChange}
                                    className="form-input"
                                    required
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Event Type
                                </label>
                                <select
                                    name="type"
                                    value={newEvent.type}
                                    onChange={handleNewEventChange}
                                    className="form-select"
                                >
                                    <option value="assignment">Assignment</option>
                                    <option value="quiz">Quiz</option>
                                    <option value="exam">Exam</option>
                                    <option value="meeting">Meeting</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Course (Optional)
                                </label>
                                <input
                                    type="text"
                                    name="course"
                                    value={newEvent.course}
                                    onChange={handleNewEventChange}
                                    className="form-input"
                                    placeholder="Enter course name"
                                />
                            </div>

                            <div className="form-group">
                                <label className="form-label">
                                    Description (Optional)
                                </label>
                                <textarea
                                    name="description"
                                    value={newEvent.description}
                                    onChange={handleNewEventChange}
                                    rows={3}
                                    className="form-textarea"
                                    placeholder="Enter event description"
                                />
                            </div>

                            <div className="flex space-x-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowNewEventForm(false);
                                        setSelectedDate(null);
                                    }}
                                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-md transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 btn-primary"
                                >
                                    Add Event
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CalendarComponent;
