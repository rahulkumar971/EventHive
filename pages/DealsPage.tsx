import React, { useState, useEffect, useCallback } from 'react';
import { Deal, DealStage } from '../types';
import { getDeals, addDeal, updateDeal, deleteDeal } from '../services/apiService';

const stageColors: { [key in DealStage]: string } = {
    [DealStage.Prospecting]: 'border-t-gray-400',
    [DealStage.Proposal]: 'border-t-blue-500',
    [DealStage.Negotiation]: 'border-t-yellow-500',
    [DealStage.ClosedWon]: 'border-t-green-500',
    [DealStage.ClosedLost]: 'border-t-red-500',
};

const DealModal = ({ isOpen, onClose, onSave, deal, onDelete }: { isOpen: boolean, onClose: () => void, onSave: (deal: Deal | Omit<Deal, 'id'>) => void, deal: Deal | null, onDelete: (dealId: string) => void }) => {
    const [formData, setFormData] = useState<Partial<Deal>>({});

    React.useEffect(() => {
        if(deal) {
            setFormData(deal);
        } else {
            setFormData({ 
                name: '', 
                company: '',
                value: 0,
                stage: DealStage.Prospecting, 
                closeDate: new Date().toISOString().split('T')[0],
            });
        }
    }, [deal]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const isValueField = name === 'value';
        setFormData(prev => ({ ...prev, [name]: isValueField ? Number(value) : value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as Deal | Omit<Deal, 'id'>);
        onClose();
    };

    const handleDelete = () => {
        if (deal && window.confirm('Are you sure you want to delete this deal?')) {
            onDelete(deal.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-lg">
                <h2 className="text-2xl font-bold mb-6 text-dark">{deal ? 'Edit Deal' : 'Add New Deal'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Deal Name" name="name" value={formData.name || ''} onChange={handleChange} />
                    <InputField label="Company" name="company" value={formData.company || ''} onChange={handleChange} />
                    <InputField label="Value ($)" name="value" type="number" value={String(formData.value || 0)} onChange={handleChange} />
                    <InputField label="Expected Close Date" name="closeDate" type="date" value={formData.closeDate || ''} onChange={handleChange} />
                    
                    <div>
                        <label className="block text-sm font-medium text-medium">Stage</label>
                        <select name="stage" value={formData.stage || DealStage.Prospecting} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3">
                            {Object.values(DealStage).map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </div>
                    
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {deal && (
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


const DealCard = ({ deal, onEdit }: { deal: Deal; onEdit: () => void }) => (
    <div className="bg-white p-4 rounded-lg border border-gray-200/80 mb-4 cursor-pointer hover:shadow-md transition-shadow" onClick={onEdit}>
        <h4 className="font-semibold text-dark flex-1 pr-2">{deal.name}</h4>
        <p className="text-sm text-medium">{deal.company}</p>
        <div className="flex justify-between items-center mt-3 text-sm">
            <span className="font-bold text-dark">
                ${deal.value.toLocaleString()}
            </span>
            <span className="text-medium">{deal.closeDate}</span>
        </div>
    </div>
);

const DealColumn = ({ title, deals, onEditDeal }: { title: string; deals: Deal[]; onEditDeal: (deal: Deal) => void }) => {
    return (
        <div className="bg-white rounded-xl p-4 border border-gray-200/80 flex-1 min-w-[280px]">
            <h3 className={`text-lg font-bold text-dark mb-4 pb-2 border-b-2 border-gray-100`}>{title} <span className="text-sm font-medium text-medium">({deals.length})</span></h3>
            <div className="space-y-4">
                {deals.map(deal => <DealCard key={deal.id} deal={deal} onEdit={() => onEditDeal(deal)} />)}
            </div>
        </div>
    );
};

const DealsPage = () => {
    const [deals, setDeals] = useState<Deal[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);

    const fetchDeals = useCallback(async () => {
        const data = await getDeals();
        setDeals(data);
    }, []);

    useEffect(() => {
        fetchDeals();
    }, [fetchDeals]);


    const handleSaveDeal = async (dealData: Deal | Omit<Deal, 'id'>) => {
        if ('id' in dealData) {
            await updateDeal(dealData as Deal);
        } else {
            await addDeal(dealData as Omit<Deal, 'id'>);
        }
        fetchDeals();
    };

    const handleDeleteDeal = async (dealId: string) => {
        await deleteDeal(dealId);
        fetchDeals();
    };

    const openModal = (deal: Deal | null = null) => {
        setSelectedDeal(deal);
        setIsModalOpen(true);
    };
    
    const dealsByStage = (stage: DealStage) => deals.filter(deal => deal.stage === stage);

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Deals Pipeline</h1>
                 <button onClick={() => openModal()} className="w-full sm:w-auto px-4 py-2 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center">
                    <PlusIcon className="w-5 h-5 mr-2" /> Add Deal
                </button>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 hide-scrollbar">
                {Object.values(DealStage).map(stage => (
                    <DealColumn key={stage} title={stage} deals={dealsByStage(stage)} onEditDeal={openModal} />
                ))}
            </div>
            <DealModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveDeal} deal={selectedDeal} onDelete={handleDeleteDeal} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default DealsPage;
