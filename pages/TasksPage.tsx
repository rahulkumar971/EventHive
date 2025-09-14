import React, { useState, useEffect, useCallback } from 'react';
import { Task, TaskStatus, TaskPriority, User, Event } from '../types';
import { getTasks, addTask, updateTask, deleteTask, getUsers, getEvents } from '../services/apiService';

const priorityColors: { [key in TaskPriority]: { bg: string; text: string } } = {
    [TaskPriority.High]: { bg: 'bg-red-100', text: 'text-red-700' },
    [TaskPriority.Medium]: { bg: 'bg-yellow-100', text: 'text-yellow-700' },
    [TaskPriority.Low]: { bg: 'bg-green-100', text: 'text-green-700' },
};

const TaskModal = ({ isOpen, onClose, onSave, task, onDelete, users, events }: { isOpen: boolean, onClose: () => void, onSave: (task: Task | Omit<Task, 'id'>) => void, task: Task | null, onDelete: (taskId: string) => void, users: User[], events: Event[] }) => {
    // FIX: Initialize with a default object to match the expected type.
    const [formData, setFormData] = useState<Task | Omit<Task, 'id'>>({
        title: '',
        status: TaskStatus.ToDo,
        priority: TaskPriority.Medium,
        deadline: new Date().toISOString().split('T')[0],
        assignee: undefined,
        relatedEvent: undefined
    });

    React.useEffect(() => {
        if(task) {
            setFormData(task);
        } else {
            setFormData({ 
                title: '', 
                status: TaskStatus.ToDo, 
                priority: TaskPriority.Medium, 
                deadline: new Date().toISOString().split('T')[0],
                assignee: undefined,
                relatedEvent: undefined
            });
        }
    }, [task]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
        onClose();
    };

    const handleDelete = () => {
        if (task && window.confirm('Are you sure you want to delete this task?')) {
            onDelete(task.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{task ? 'Edit Task' : 'Add New Task'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-medium">Title</label>
                        <input type="text" name="title" value={formData.title || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" required />
                    </div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-medium">Status</label>
                            <select name="status" value={formData.status || TaskStatus.ToDo} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                                {Object.values(TaskStatus).map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-medium">Priority</label>
                            <select name="priority" value={formData.priority || TaskPriority.Medium} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                                {Object.values(TaskPriority).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-medium">Deadline</label>
                        <input type="date" name="deadline" value={formData.deadline || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-medium">Assignee</label>
                            <select name="assignee" value={formData.assignee || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                                <option value="">Unassigned</option>
                                {users.map(user => <option key={user.id} value={user.name}>{user.name}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-medium">Related Event</label>
                            <select name="relatedEvent" value={formData.relatedEvent || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                                <option value="">None</option>
                                {events.map(event => <option key={event.id} value={event.name}>{event.name}</option>)}
                            </select>
                        </div>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {task && (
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

const TaskCard = ({ task, onEdit }: { task: Task; onEdit: () => void }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200/80 mb-4">
        <div className="flex justify-between items-start">
             <h4 className="font-semibold text-dark flex-1 pr-2">{task.title}</h4>
            <button onClick={onEdit} className="flex-shrink-0 text-medium hover:text-dark p-1 -mt-1 -mr-1 rounded-full hover:bg-gray-100">
                <PencilIcon className="w-4 h-4" />
            </button>
        </div>
        <div className="flex justify-between items-center mt-3 text-sm">
            <span className={`px-2.5 py-1 text-xs font-semibold rounded-full ${priorityColors[task.priority].bg} ${priorityColors[task.priority].text}`}>
                {task.priority}
            </span>
            <span className="text-medium">{task.deadline}</span>
        </div>
        {task.assignee && (
             <div className="flex items-center mt-3 pt-3 border-t border-gray-200/80">
                <img src={`https://picsum.photos/seed/${task.assignee}/24`} alt={task.assignee} className="w-6 h-6 rounded-full mr-2"/>
                <span className="text-sm text-medium">{task.assignee}</span>
            </div>
        )}
    </div>
);

const TaskColumn = ({ title, tasks, onEditTask }: { title: string; tasks: Task[]; onEditTask: (task: Task) => void }) => {
    return (
        <div className="bg-white rounded-xl p-4 border border-gray-200/80 flex-1">
            <h3 className={`text-lg font-bold text-dark mb-4 pb-2`}>{title} <span className="text-sm font-medium text-medium">({tasks.length})</span></h3>
            <div className="space-y-4">
                {tasks.map(task => <TaskCard key={task.id} task={task} onEdit={() => onEditTask(task)} />)}
            </div>
        </div>
    );
};

const TasksPage = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [users, setUsers] = useState<User[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTask, setSelectedTask] = useState<Task | null>(null);

    const fetchData = useCallback(async () => {
        const [tasksData, usersData, eventsData] = await Promise.all([getTasks(), getUsers(), getEvents()]);
        setTasks(tasksData);
        setUsers(usersData);
        setEvents(eventsData);
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleSaveTask = async (taskData: Task | Omit<Task, 'id'>) => {
        if ('id' in taskData) {
            await updateTask(taskData as Task);
        } else {
            await addTask(taskData as Omit<Task, 'id'>);
        }
        fetchData();
        setIsModalOpen(false);
    };

    const handleDeleteTask = async (taskId: string) => {
        await deleteTask(taskId);
        fetchData();
        setIsModalOpen(false);
    };

    const openModal = (task: Task | null = null) => {
        setSelectedTask(task);
        setIsModalOpen(true);
    };
    
    const tasksByStatus = (status: TaskStatus) => tasks.filter(task => task.status === status);

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Tasks Board</h1>
                 <button onClick={() => openModal()} className="w-full sm:w-auto px-4 py-2 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Task
                </button>
            </div>
            <div className="flex flex-col lg:flex-row gap-6">
                <TaskColumn title="To Do" tasks={tasksByStatus(TaskStatus.ToDo)} onEditTask={openModal} />
                <TaskColumn title="In Progress" tasks={tasksByStatus(TaskStatus.InProgress)} onEditTask={openModal} />
                <TaskColumn title="Completed" tasks={tasksByStatus(TaskStatus.Completed)} onEditTask={openModal} />
            </div>
            <TaskModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveTask} task={selectedTask} onDelete={handleDeleteTask} users={users} events={events} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const PencilIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.5L16.732 3.732z" />
    </svg>
);
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default TasksPage;