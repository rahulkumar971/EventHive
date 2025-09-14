import React, { useState, useEffect, useCallback } from 'react';
import { Contact, ContactCategory } from '../types';
import { getContacts, addContact, updateContact, deleteContact } from '../services/apiService';

const ContactModal = ({ isOpen, onClose, onSave, contact, onDelete }: { isOpen: boolean, onClose: () => void, onSave: (contact: Contact | Omit<Contact, 'id'>) => void, contact: Contact | null, onDelete: (contactId: string) => void }) => {
    const [formData, setFormData] = useState<Partial<Contact>>({});

    React.useEffect(() => {
        if (contact) {
            setFormData(contact);
        } else {
             setFormData({
                name: '', 
                company: '', 
                email: '', 
                phone: '', 
                category: 'Customer' 
            });
        }
    }, [contact]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value as ContactCategory }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as Contact | Omit<Contact, 'id'>);
        onClose();
    };

    const handleDelete = () => {
        if (contact && window.confirm('Are you sure you want to delete this contact?')) {
            onDelete(contact.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{contact ? 'Edit Contact' : 'Add New Contact'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-medium">Name</label>
                        <input type="text" name="name" value={formData.name || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Company</label>
                        <input type="text" name="company" value={formData.company || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Email</label>
                        <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Phone</label>
                        <input type="tel" name="phone" value={formData.phone || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3" />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Category</label>
                        <select name="category" value={formData.category || 'Customer'} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                            <option value="Customer">Customer</option>
                            <option value="Partner">Partner</option>
                            <option value="Employee">Employee</option>
                        </select>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {contact && (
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

const ContactCard = ({ contact, onEdit }: { contact: Contact; onEdit: () => void; }) => (
    <div className="bg-card p-5 rounded-2xl shadow-soft text-center flex flex-col items-center">
        <img src={contact.avatar} alt={contact.name} className="w-20 h-20 rounded-full mb-4 ring-2 ring-gray-100" />
        <h3 className="text-lg font-bold text-dark">{contact.name}</h3>
        <p className="text-sm text-medium">{contact.company}</p>
        <div className="mt-4 pt-4 border-t border-gray-100 w-full flex justify-center space-x-2">
             <a href={`mailto:${contact.email}`} className="text-medium hover:text-dark p-2 rounded-full hover:bg-gray-100 transition-colors" title="Email">
                <MailIcon className="w-5 h-5" />
            </a>
            <a href={`tel:${contact.phone}`} className="text-medium hover:text-dark p-2 rounded-full hover:bg-gray-100 transition-colors" title="Call">
                <PhoneIcon className="w-5 h-5" />
            </a>
            <button onClick={onEdit} className="text-medium hover:text-dark p-2 rounded-full hover:bg-gray-100 transition-colors" title="Edit">
                <PencilIcon className="w-5 h-5" />
            </button>
        </div>
    </div>
);


const ContactsPage = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedContact, setSelectedContact] = useState<Contact | null>(null);
    const [searchTerm, setSearchTerm] = useState('');
    const filterTabs = ['All Contacts', 'Employee', 'Partners', 'Customers'];
    const [activeTab, setActiveTab] = useState(filterTabs[0]);

    const fetchContacts = useCallback(async () => {
        const data = await getContacts();
        setContacts(data);
    }, []);

    useEffect(() => {
        fetchContacts();
    }, [fetchContacts]);


    const handleSaveContact = async (contactData: Contact | Omit<Contact, 'id'>) => {
        if ('id' in contactData) {
            await updateContact(contactData as Contact);
        } else {
            await addContact(contactData as Omit<Contact, 'id'>);
        }
        fetchContacts();
        setIsModalOpen(false);
    };

    const handleDeleteContact = async (contactId: string) => {
        await deleteContact(contactId);
        fetchContacts();
        setIsModalOpen(false);
    };

    const openModal = (contact: Contact | null = null) => {
        setSelectedContact(contact);
        setIsModalOpen(true);
    };

    const filteredContacts = contacts.filter(contact => {
        const categoryMatch =
            activeTab === 'All Contacts' ||
            (activeTab === 'Employee' && contact.category === 'Employee') ||
            (activeTab === 'Partners' && contact.category === 'Partner') ||
            (activeTab === 'Customers' && contact.category === 'Customer');

        if (!categoryMatch) return false;

        const searchMatch =
            contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            contact.company.toLowerCase().includes(searchTerm.toLowerCase());

        return searchMatch;
    });

    return (
        <div>
            <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
                <h1 className="text-3xl font-bold text-dark">Contacts</h1>
                <div className="flex items-center gap-4 w-full md:w-auto">
                     <div className="relative w-full md:w-64">
                        <input
                            type="text"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-card border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    </div>
                    <button onClick={() => openModal()} className="px-5 py-2.5 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center font-semibold whitespace-nowrap">
                        <PlusIcon className="w-5 h-5 mr-2" /> Add Contact
                    </button>
                </div>
            </div>

            <div className="border-b border-gray-200/80 mb-6">
                <div className="overflow-x-auto hide-scrollbar">
                    <nav className="-mb-px flex space-x-6">
                        {filterTabs.map(tab => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`py-3 px-1 border-b-2 font-semibold text-sm whitespace-nowrap ${
                                    activeTab === tab
                                        ? 'border-primary text-primary'
                                        : 'border-transparent text-medium hover:text-dark hover:border-gray-300'
                                }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredContacts.map(contact => (
                    <ContactCard key={contact.id} contact={contact} onEdit={() => openModal(contact)} />
                ))}
            </div>
            <ContactModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveContact} contact={selectedContact} onDelete={handleDeleteContact} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>;
const MailIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>;
const PhoneIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>;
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

export default ContactsPage;
