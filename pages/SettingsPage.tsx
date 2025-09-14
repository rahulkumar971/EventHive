import React, { useState, useEffect, useCallback } from 'react';
import { User } from '../types';
import { getUsers, inviteUser, removeUser } from '../services/apiService';

// Icons for tabs
const UserIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>;
const UsersIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 016-6h6a6 6 0 016 6v1h-3M16 3.13a4 4 0 010 5.74m3 1.125a4 4 0 010 5.74" /></svg>;
const BellIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const SunIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" /></svg>;
const CreditCardIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);


// --- Components for each tab ---

const InputField = ({ label, type, value, onChange, name }: { label: string; type: string; value: string; onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; name: string }) => (
    <div>
        <label className="block text-sm font-medium text-medium">{label}</label>
        <input type={type} name={name} value={value} onChange={onChange} className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
    </div>
);

const ProfileSettings = () => {
    const [profile, setProfile] = useState({ name: 'Morgan', email: 'morgan@eventhive.com' });
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setProfile(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert('Profile settings saved!');
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4 text-dark">My Profile</h2>
            <form onSubmit={handleSubmit} className="space-y-4 max-w-lg">
                <InputField label="Full Name" name="name" type="text" value={profile.name} onChange={handleChange} />
                <InputField label="Email Address" name="email" type="email" value={profile.email} onChange={handleChange} />
                <div className="pt-2">
                    <button type="submit" className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-focus">Save Changes</button>
                </div>
            </form>
        </div>
    );
};

const InviteModal = ({ isOpen, onClose, onInvite }: { isOpen: boolean, onClose: () => void, onInvite: (email: string) => void }) => {
    const [email, setEmail] = useState('');
    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email) {
            onInvite(email);
            setEmail('');
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-dark">Invite Team Member</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-medium">Email Address</label>
                        <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary" required />
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-100 text-dark rounded-lg hover:bg-gray-200">Cancel</button>
                        <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-focus">Send Invite</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const TeamManagement = () => {
    const [users, setUsers] = useState<User[]>([]);
    const [isInviteModalOpen, setInviteModalOpen] = useState(false);

    const fetchUsers = useCallback(async () => {
        const data = await getUsers();
        setUsers(data);
    }, []);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    const handleInvite = async (email: string) => {
        await inviteUser(email);
        fetchUsers();
        setInviteModalOpen(false);
    };

    const handleRemove = async (userId: string) => {
        if (window.confirm('Are you sure you want to remove this team member?')) {
            await removeUser(userId);
            fetchUsers();
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-dark">Team Members</h2>
                <button onClick={() => setInviteModalOpen(true)} className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-focus">Invite Member</button>
            </div>
            <ul className="divide-y divide-gray-100">
                {users.map(user => (
                    <li key={user.id} className="py-4 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center">
                            <img className="h-10 w-10 rounded-full" src={`https://picsum.photos/seed/${user.name}/100`} alt={user.name} />
                            <div className="ml-3">
                                <p className="text-sm font-medium text-dark">{user.name}</p>
                                <p className="text-sm text-medium">{user.email}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="px-2.5 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-700">{user.role}</span>
                            <button
                                onClick={() => handleRemove(user.id)}
                                disabled={user.role === 'Admin'}
                                className="text-medium hover:text-red-600 disabled:text-gray-300 disabled:cursor-not-allowed p-1 rounded-full hover:bg-gray-100"
                                title="Remove member"
                            >
                                <TrashIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
            <InviteModal isOpen={isInviteModalOpen} onClose={() => setInviteModalOpen(false)} onInvite={handleInvite} />
        </div>
    );
};

const Toggle = ({ label, enabled, setEnabled }: { label: string, enabled: boolean, setEnabled: (enabled: boolean) => void }) => (
    <div className="flex items-center justify-between py-3">
        <span className="text-sm font-medium text-dark">{label}</span>
        <button onClick={() => setEnabled(!enabled)} className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary ${enabled ? 'bg-primary' : 'bg-gray-200'}`}>
            <span className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform ${enabled ? 'translate-x-6' : 'translate-x-1'}`} />
        </button>
    </div>
);


const NotificationSettings = () => {
    const [notifications, setNotifications] = useState({
        newLead: true,
        taskDeadline: true,
        eventReminder: false,
        mentions: true,
        eventChanges: true,
    });

    const handleSave = () => {
        alert('Notification settings saved!');
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4 text-dark">Notifications</h2>
            <div className="max-w-lg space-y-4">
                <div>
                    <h3 className="text-md font-semibold text-medium mb-2">Email Notifications</h3>
                    <div className="divide-y divide-gray-100">
                        <Toggle label="New lead assigned to me" enabled={notifications.newLead} setEnabled={(val) => setNotifications(p => ({...p, newLead: val}))} />
                        <Toggle label="Upcoming task deadlines" enabled={notifications.taskDeadline} setEnabled={(val) => setNotifications(p => ({...p, taskDeadline: val}))} />
                        <Toggle label="Event reminders" enabled={notifications.eventReminder} setEnabled={(val) => setNotifications(p => ({...p, eventReminder: val}))} />
                    </div>
                </div>
                 <div>
                    <h3 className="text-md font-semibold text-medium mb-2">Push Notifications</h3>
                    <div className="divide-y divide-gray-100">
                        <Toggle label="Someone mentions me" enabled={notifications.mentions} setEnabled={(val) => setNotifications(p => ({...p, mentions: val}))} />
                        <Toggle label="Event status changes" enabled={notifications.eventChanges} setEnabled={(val) => setNotifications(p => ({...p, eventChanges: val}))} />
                    </div>
                </div>
                 <div className="pt-2">
                    <button type="button" onClick={handleSave} className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-focus">Save Changes</button>
                </div>
            </div>
        </div>
    );
};

const AppearanceSettings = () => {
    const [theme, setTheme] = useState('System');

    const handleSave = () => {
        alert('Appearance settings saved!');
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4 text-dark">Appearance</h2>
             <div className="max-w-lg space-y-4">
                <p className="text-sm text-medium">Choose how EventHive looks to you. Select a theme preference.</p>
                <div className="space-y-2">
                    {['Light', 'Dark', 'System'].map(t => (
                        <label key={t} className="flex items-center p-3 border border-gray-200 rounded-lg has-[:checked]:bg-primary/5 has-[:checked]:border-primary cursor-pointer">
                            <input type="radio" name="theme" value={t} checked={theme === t} onChange={(e) => setTheme(e.target.value)} className="h-4 w-4 text-primary focus:ring-primary border-gray-300" />
                            <span className="ml-3 text-sm font-medium text-dark">{t}</span>
                        </label>
                    ))}
                </div>
                <div className="pt-2">
                    <button type="button" onClick={handleSave} className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-focus">Save Changes</button>
                </div>
            </div>
        </div>
    );
}

const BillingSettings = () => {
    const billingHistory = [
        { id: 1, date: '2023-10-01', amount: '$49.00', invoice: '#' },
        { id: 2, date: '2023-09-01', amount: '$49.00', invoice: '#' },
        { id: 3, date: '2023-08-01', amount: '$49.00', invoice: '#' },
    ];
    return (
        <div>
            <h2 className="text-xl font-semibold mb-4 text-dark">Billing</h2>
            <div className="space-y-6">
                <div className="p-6 border border-gray-200 rounded-lg flex justify-between items-center">
                    <div>
                        <p className="text-sm font-medium text-medium">Current Plan</p>
                        <p className="text-lg font-bold text-dark">Pro Plan</p>
                    </div>
                    <button className="px-5 py-2.5 bg-primary text-white font-semibold rounded-lg hover:bg-primary-focus">Upgrade Plan</button>
                </div>
                <div>
                     <h3 className="text-md font-semibold text-medium mb-2">Billing History</h3>
                     <div className="overflow-x-auto border border-gray-200 rounded-lg">
                        <table className="min-w-full">
                             <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Date</th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-medium uppercase tracking-wider">Amount</th>
                                    <th className="px-6 py-3 text-right text-xs font-semibold text-medium uppercase tracking-wider">Invoice</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-100">
                                {billingHistory.map(item => (
                                    <tr key={item.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{item.date}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{item.amount}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm">
                                            <a href={item.invoice} className="font-semibold text-primary hover:underline">Download</a>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}


// --- Main Settings Page ---

const settingsTabs = [
    { id: 'profile', label: 'Profile', icon: UserIcon, component: ProfileSettings },
    { id: 'team', label: 'Team', icon: UsersIcon, component: TeamManagement },
    { id: 'notifications', label: 'Notifications', icon: BellIcon, component: NotificationSettings },
    { id: 'appearance', label: 'Appearance', icon: SunIcon, component: AppearanceSettings },
    { id: 'billing', label: 'Billing', icon: CreditCardIcon, component: BillingSettings },
];


const SettingsPage = () => {
    const [activeTab, setActiveTab] = useState('profile');

    const ActiveComponent = settingsTabs.find(tab => tab.id === activeTab)?.component || ProfileSettings;

    return (
        <div>
            <h1 className="text-3xl font-bold text-dark mb-6">Settings</h1>
            <div className="bg-card rounded-2xl shadow-soft">
                <div className="flex flex-col md:flex-row">
                    {/* Sidebar Navigation */}
                    <nav className="flex-shrink-0 md:w-64 p-4 border-b md:border-b-0 md:border-r border-gray-100">
                        <ul className="space-y-1">
                            {settingsTabs.map(tab => (
                                <li key={tab.id}>
                                    <button
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`w-full flex items-center px-4 py-2.5 text-sm font-semibold rounded-lg transition-colors ${
                                            activeTab === tab.id
                                                ? 'bg-primary/10 text-primary'
                                                : 'text-medium hover:bg-gray-100 hover:text-dark'
                                        }`}
                                    >
                                        <tab.icon className="w-5 h-5 mr-3" />
                                        <span>{tab.label}</span>
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Content Area */}
                    <div className="flex-1 p-6 md:p-8">
                        <ActiveComponent />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SettingsPage;
