import React, { useState, useEffect, useCallback } from 'react';
import { Lead, LeadStatus } from '../types';
import { getLeads, addLead, updateLead, deleteLead } from '../services/apiService';

const statusColors: { [key in LeadStatus]: string } = {
    [LeadStatus.Hot]: 'bg-red-100 text-red-700',
    [LeadStatus.Warm]: 'bg-yellow-100 text-yellow-700',
    [LeadStatus.Cold]: 'bg-blue-100 text-blue-700',
    [LeadStatus.Closed]: 'bg-green-100 text-green-700',
};

const LeadModal = ({ isOpen, onClose, onSave, lead, onDelete }: { isOpen: boolean, onClose: () => void, onSave: (lead: Lead | Omit<Lead, 'id'>) => void, lead: Lead | null, onDelete: (leadId: string) => void }) => {
    // FIX: Initialize with a default object to match the expected type.
    const [formData, setFormData] = useState<Lead | Omit<Lead, 'id'>>({
        name: '',
        company: '',
        email: '',
        phone: '',
        status: LeadStatus.Warm,
        lastContacted: new Date().toISOString().split('T')[0],
        aiScore: Math.floor(Math.random() * 100),
        notes: ''
    });

    React.useEffect(() => {
        if (lead) {
            setFormData(lead);
        } else {
            setFormData({
                name: '', 
                company: '', 
                email: '', 
                phone: '', 
                status: LeadStatus.Warm, 
                lastContacted: new Date().toISOString().split('T')[0], 
                aiScore: Math.floor(Math.random() * 100), 
                notes: ''
            });
        }
    }, [lead]);
    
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
        if (lead && window.confirm('Are you sure you want to delete this lead?')) {
            onDelete(lead.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{lead ? 'Edit Lead' : 'Add New Lead'}</h2>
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
                        <input type="email" name="email" value={formData.email || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3" required/>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Status</label>
                        <select name="status" value={formData.status || LeadStatus.Warm} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                            {Object.values(LeadStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <div>
                             {lead && (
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

const LeadsPage = () => {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedLead, setSelectedLead] = useState<Lead | null>(null);

    const fetchLeads = useCallback(async () => {
        const leadsData = await getLeads();
        setLeads(leadsData);
    }, []);

    useEffect(() => {
        fetchLeads();
    }, [fetchLeads]);

    const handleSaveLead = async (leadData: Lead | Omit<Lead, 'id'>) => {
        if ('id' in leadData) {
            await updateLead(leadData as Lead);
        } else {
            await addLead(leadData as Omit<Lead, 'id'>);
        }
        fetchLeads();
    };

    const handleDeleteLead = async (leadId: string) => {
        await deleteLead(leadId);
        fetchLeads();
    };

    const openModal = (lead: Lead | null = null) => {
        setSelectedLead(lead);
        setIsModalOpen(true);
    };
    
    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Leads</h1>
                <button onClick={() => openModal()} className="w-full sm:w-auto px-5 py-2.5 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center font-semibold">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Lead
                </button>
            </div>

            {/* Desktop Table View */}
            <div className="bg-card rounded-2xl shadow-soft overflow-hidden hidden md:block">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Name</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Company</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">AI Score</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Last Contacted</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-medium uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {leads.map((lead) => (
                                <tr key={lead.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-dark">{lead.name}</div>
                                        <div className="text-sm text-medium">{lead.email}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{lead.company}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[lead.status]}`}>{lead.status}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-dark font-semibold">{lead.aiScore}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{lead.lastContacted}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openModal(lead)} className="text-dark hover:underline font-semibold">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Mobile Card View */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
                {leads.map(lead => (
                    <div key={lead.id} className="bg-card p-4 rounded-2xl shadow-soft space-y-3">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="font-bold text-dark">{lead.name}</p>
                                <p className="text-sm text-medium">{lead.company}</p>
                            </div>
                            <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[lead.status]}`}>{lead.status}</span>
                        </div>
                        <div className="text-sm text-medium border-t border-gray-100 pt-3 space-y-1">
                            <p><span className="font-semibold text-gray-600">AI Score:</span> {lead.aiScore}</p>
                            <p><span className="font-semibold text-gray-600">Last Contacted:</span> {lead.lastContacted}</p>
                            <p>{lead.email}</p>
                        </div>
                         <div className="pt-2 text-right">
                            <button onClick={() => openModal(lead)} className="text-dark hover:underline font-semibold text-sm">Edit</button>
                        </div>
                    </div>
                ))}
            </div>
            
            <LeadModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveLead} lead={selectedLead} onDelete={handleDeleteLead} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default LeadsPage;