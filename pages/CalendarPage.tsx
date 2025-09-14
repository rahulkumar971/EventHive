import React, { useState, useEffect, useCallback } from 'react';
import { getEvents, addEvent, updateEvent, deleteEvent } from '../services/apiService';
import { Event, EventStatus } from '../types';

const EventModal = ({ isOpen, onClose, onSave, event, onDelete }: { isOpen: boolean, onClose: () => void, onSave: (event: Event | Omit<Event, 'id'>) => void, event: Event | null, onDelete: (eventId: string) => void }) => {
    // FIX: Initialize with a default object to match the expected type.
    const [formData, setFormData] = useState<Event | Omit<Event, 'id'>>({
        name: '',
        client: '',
        date: new Date().toISOString().split('T')[0],
        time: '12:00',
        location: '',
        status: EventStatus.Pending,
        team: [],
        reminder: 'None'
    });

    React.useEffect(() => {
        if (event) {
             setFormData(event);
        } else {
            setFormData({
                name: '', 
                client: '', 
                date: new Date().toISOString().split('T')[0], 
                time: '12:00', 
                location: '', 
                status: EventStatus.Pending, 
                team: [], 
                reminder: 'None'
            });
        }
    }, [event]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    const handleDelete = () => {
        if (event && window.confirm('Are you sure you want to delete this event?')) {
            onDelete(event.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{event ? 'Edit Event' : 'Add New Event'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-medium">Event Name</label>
                        <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-medium">Client</label>
                        <input type="text" name="client" value={formData.client || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3" required />
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-medium">Date</label>
                            <input type="date" name="date" value={formData.date || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-medium">Time</label>
                            <input type="time" name="time" value={formData.time || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3" />
                        </div>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Location</label>
                        <input type="text" name="location" value={formData.location || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-medium">Status</label>
                            <select name="status" value={formData.status || EventStatus.Pending} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3">
                                {Object.values(EventStatus).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-medium">Reminder</label>
                            <select name="reminder" value={formData.reminder || 'None'} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3">
                                <option value="None">None</option>
                                <option value="1 hour before">1 hour before</option>
                                <option value="1 day before">1 day before</option>
                                <option value="2 days before">2 days before</option>
                            </select>
                        </div>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {event && (
                                <button type="button" onClick={handleDelete} className="flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50">
                                    <TrashIcon className="w-4 h-4 mr-1.5" />
                                    Delete
                                </button>
                            )}
                        </div>
                        <div className="flex space-x-4">
                            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-100 text-dark rounded-lg hover:bg-gray-200">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-focus">Save</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

const CalendarPage = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [currentDate, setCurrentDate] = useState(new Date());

    const fetchEvents = useCallback(async () => {
        const data = await getEvents();
        setEvents(data);
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    const handleSaveEvent = async (eventData: Event | Omit<Event, 'id'>) => {
        if ('id' in eventData) {
            await updateEvent(eventData as Event);
        } else {
            await addEvent(eventData as Omit<Event, 'id'>);
        }
        setIsModalOpen(false);
        fetchEvents();
    };

    const handleDeleteEvent = async (eventId: string) => {
        await deleteEvent(eventId);
        fetchEvents();
    };

    const openModal = (event: Event | null = null) => {
        setSelectedEvent(event);
        setIsModalOpen(true);
    };

    const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(startOfMonth);
    startDate.setDate(startDate.getDate() - startOfMonth.getDay());
    const endDate = new Date(endOfMonth);
    endDate.setDate(endDate.getDate() + (6 - endOfMonth.getDay()));

    const calendarDays = [];
    let day = new Date(startDate);
    while (day <= endDate) {
        calendarDays.push(new Date(day));
        day.setDate(day.getDate() + 1);
    }

    const eventsByDate = events.reduce((acc, event) => {
        const dateKey = new Date(event.date).toDateString();
        if (!acc[dateKey]) {
            acc[dateKey] = [];
        }
        acc[dateKey].push(event);
        return acc;
    }, {} as Record<string, Event[]>);

    const prevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };
    
    const isToday = (date: Date) => {
        const today = new Date();
        return date.getDate() === today.getDate() &&
               date.getMonth() === today.getMonth() &&
               date.getFullYear() === today.getFullYear();
    };

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Calendar</h1>
                 <button onClick={() => openModal()} className="w-full sm:w-auto px-5 py-2.5 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center font-semibold">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Event
                </button>
            </div>
            
            <div className="bg-card rounded-2xl shadow-soft p-2 sm:p-6">
                <div className="flex justify-between items-center mb-4">
                    <button onClick={prevMonth} className="p-2 rounded-full hover:bg-gray-100">
                        <ChevronLeftIcon className="w-6 h-6 text-medium" />
                    </button>
                    <h2 className="text-xl font-bold text-dark">
                        {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                    </h2>
                    <button onClick={nextMonth} className="p-2 rounded-full hover:bg-gray-100">
                        <ChevronRightIcon className="w-6 h-6 text-medium" />
                    </button>
                </div>

                <div className="grid grid-cols-7 gap-px bg-gray-200 border border-gray-200">
                    {daysOfWeek.map(day => (
                        <div key={day} className="text-center py-3 bg-gray-50 text-xs font-semibold text-medium uppercase">
                            <span className="hidden sm:inline">{day}</span>
                            <span className="sm:hidden">{day.slice(0, 1)}</span>
                        </div>
                    ))}
                     {calendarDays.map((date, index) => {
                        const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                        const eventsForDay = eventsByDate[date.toDateString()] || [];
                        return (
                             <div key={index} className={`relative bg-white p-1 sm:p-2 h-20 sm:h-28 md:h-32 lg:h-36 flex flex-col overflow-hidden ${isCurrentMonth ? '' : 'bg-gray-50'}`}>
                                <span className={`text-xs sm:text-sm font-semibold ${isCurrentMonth ? 'text-dark' : 'text-gray-400'} ${isToday(date) ? 'bg-primary text-white rounded-full w-6 h-6 flex items-center justify-center' : ''}`}>
                                    {date.getDate()}
                                </span>
                                <div className="mt-1 flex-1 overflow-y-auto text-xs space-y-1">
                                    {eventsForDay.map(event => (
                                        <button key={event.id} onClick={() => openModal(event)} className="w-full text-left bg-green-100 text-green-800 p-1 rounded text-[10px] sm:text-xs leading-tight truncate hover:bg-green-200 focus:outline-none focus:ring-1 focus:ring-green-500">
                                            {event.name}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
            <EventModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveEvent} event={selectedEvent} onDelete={handleDeleteEvent} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const ChevronLeftIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>;
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default CalendarPage;