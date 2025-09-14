import React, { useState, useEffect, useCallback } from 'react';
import { Event, EventStatus } from '../types';
import { getEvents, addEvent, updateEvent, deleteEvent } from '../services/apiService';

const statusColors: { [key in EventStatus]: string } = {
    [EventStatus.InProgress]: 'bg-purple-100 text-purple-700',
    [EventStatus.Pending]: 'bg-yellow-100 text-yellow-700',
    [EventStatus.Completed]: 'bg-blue-100 text-blue-700',
    [EventStatus.Cancelled]: 'bg-gray-100 text-gray-700',
};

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
        if(event) {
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


const EventsPage = () => {
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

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

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Events</h1>
                <button onClick={() => openModal()} className="w-full sm:w-auto px-4 py-2 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Event
                </button>
            </div>

            {/* Desktop Table View */}
            <div className="bg-white border border-gray-200/80 rounded-xl overflow-hidden hidden md:block">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200/80">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Event</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Client</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Date & Time</th>
                                <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-semibold text-medium uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200/80">
                            {events.map((event) => (
                                <tr key={event.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-dark">{event.name}</div>
                                        <div className="text-sm text-medium">{event.location}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{event.client}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">
                                        {event.date} at {event.time}
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[event.status]}`}>{event.status}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openModal(event)} className="text-primary hover:text-primary-focus">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Card View */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
                {events.map(event => (
                    <div key={event.id} className="bg-white p-4 rounded-xl border border-gray-200/80 space-y-3">
                        <div>
                            <div className="flex justify-between items-start">
                                <div>
                                    <p className="font-bold text-dark">{event.name}</p>
                                    <p className="text-sm text-medium">{event.location}</p>
                                </div>
                                <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[event.status]}`}>{event.status}</span>
                            </div>
                        </div>
                        <div className="text-sm text-medium space-y-1 border-t border-gray-100 pt-3">
                            <p><span className="font-semibold text-gray-600">Client:</span> {event.client}</p>
                            <p><span className="font-semibold text-gray-600">Date:</span> {event.date} at {event.time}</p>
                        </div>
                        <div className="pt-2 text-right">
                            <button onClick={() => openModal(event)} className="text-primary hover:text-primary-focus font-semibold text-sm">Edit</button>
                        </div>
                    </div>
                ))}
            </div>

             <EventModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveEvent} event={selectedEvent} onDelete={handleDeleteEvent} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default EventsPage;