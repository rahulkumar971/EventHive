import React, { useState, useEffect, useCallback } from 'react';
import { Proposal, ProposalStatus, Event } from '../types';
import { getProposals, addProposal, updateProposal, deleteProposal, getEvents } from '../services/apiService';

const statusColors: { [key in ProposalStatus]: string } = {
    [ProposalStatus.Draft]: 'bg-gray-100 text-gray-700',
    [ProposalStatus.Sent]: 'bg-blue-100 text-blue-700',
    [ProposalStatus.Accepted]: 'bg-green-100 text-green-700',
    [ProposalStatus.Declined]: 'bg-red-100 text-red-700',
};

const ProposalModal = ({ isOpen, onClose, onSave, proposal, onDelete, events }: { isOpen: boolean, onClose: () => void, onSave: (p: Proposal | Omit<Proposal, 'id'>) => void, proposal: Proposal | null, onDelete: (pId: string) => void, events: Event[] }) => {
    const [formData, setFormData] = useState<Partial<Proposal>>({});

    React.useEffect(() => {
        if(proposal) {
            setFormData(proposal);
        } else {
            setFormData({ 
                title: '', 
                client: '', 
                status: ProposalStatus.Draft, 
                value: 0, 
                sentDate: new Date().toISOString().split('T')[0],
                event: ''
            });
        }
    }, [proposal]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isValueField = name === 'value';
        setFormData(prev => ({ ...prev, [name]: isValueField ? Number(value) : value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as Proposal | Omit<Proposal, 'id'>);
        onClose();
    };
    
    const handleDelete = () => {
        if (proposal && window.confirm('Are you sure you want to delete this proposal?')) {
            onDelete(proposal.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{proposal ? 'Edit Proposal' : 'Add New Proposal'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Proposal Title" name="title" value={formData.title || ''} onChange={handleChange} />
                    <InputField label="Client" name="client" value={formData.client || ''} onChange={handleChange} />
                    <InputField label="Value ($)" name="value" type="number" value={String(formData.value || 0)} onChange={handleChange} />
                    <InputField label="Sent Date" name="sentDate" type="date" value={formData.sentDate || ''} onChange={handleChange} />
                     <div>
                        <label className="block text-sm font-medium text-medium">Related Event</label>
                        <select name="event" value={formData.event || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                            <option value="">None</option>
                            {events.map(event => <option key={event.id} value={event.name}>{event.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-medium">Status</label>
                        <select name="status" value={formData.status || ProposalStatus.Draft} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                            {Object.values(ProposalStatus).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {proposal && (
                                <button type="button" onClick={handleDelete} className="flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50">
                                    <TrashIcon className="w-4 h-4 mr-1.5" /> Delete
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

const InputField = ({ label, name, type = 'text', value, onChange }: { label: string, name: string, type?: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div>
        <label className="block text-sm font-medium text-medium">{label}</label>
        <input type={type} name={name} value={value} onChange={onChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary" required />
    </div>
);


const ProposalsPage = () => {
    const [proposals, setProposals] = useState<Proposal[]>([]);
    const [events, setEvents] = useState<Event[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedProposal, setSelectedProposal] = useState<Proposal | null>(null);

    const fetchData = useCallback(async () => {
        const [proposalsData, eventsData] = await Promise.all([getProposals(), getEvents()]);
        setProposals(proposalsData);
        setEvents(eventsData);
    }, []);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleSaveProposal = async (proposalData: Proposal | Omit<Proposal, 'id'>) => {
        if ('id' in proposalData) {
            await updateProposal(proposalData as Proposal);
        } else {
            await addProposal(proposalData as Omit<Proposal, 'id'>);
        }
        fetchData();
    };

    const handleDeleteProposal = async (proposalId: string) => {
        await deleteProposal(proposalId);
        fetchData();
    };

    const openModal = (proposal: Proposal | null = null) => {
        setSelectedProposal(proposal);
        setIsModalOpen(true);
    };
    
    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Proposals</h1>
                <button onClick={() => openModal()} className="w-full sm:w-auto px-5 py-2.5 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center font-semibold">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Proposal
                </button>
            </div>

            <div className="bg-card rounded-2xl shadow-soft overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Title</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Client</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Status</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Value</th>
                                <th className="px-6 py-4 text-left text-xs font-semibold text-medium uppercase tracking-wider">Sent Date</th>
                                <th className="px-6 py-4 text-right text-xs font-semibold text-medium uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {proposals.map((proposal) => (
                                <tr key={proposal.id}>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <div className="text-sm font-medium text-dark">{proposal.title}</div>
                                        <div className="text-sm text-medium">{proposal.event}</div>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{proposal.client}</td>
                                    <td className="px-6 py-4 whitespace-nowrap">
                                        <span className={`px-2.5 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[proposal.status]}`}>{proposal.status}</span>
                                    </td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-dark font-semibold">${proposal.value.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-medium">{proposal.sentDate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                        <button onClick={() => openModal(proposal)} className="text-dark hover:underline font-semibold">Edit</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
            
            <ProposalModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveProposal} proposal={selectedProposal} onDelete={handleDeleteProposal} events={events} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default ProposalsPage;
