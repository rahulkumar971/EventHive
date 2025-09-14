import React, { useState, useEffect, useCallback } from 'react';
import { EmailTemplate } from '../types';
import { getEmailTemplates, addEmailTemplate, updateEmailTemplate, deleteEmailTemplate } from '../services/apiService';

const TemplateModal = ({ isOpen, onClose, onSave, template, onDelete }: { isOpen: boolean, onClose: () => void, onSave: (t: EmailTemplate | Omit<EmailTemplate, 'id'>) => void, template: EmailTemplate | null, onDelete: (tId: string) => void }) => {
    const [formData, setFormData] = useState<Partial<EmailTemplate>>({});

    React.useEffect(() => {
        if(template) {
            setFormData(template);
        } else {
            setFormData({ name: '', subject: '', body: '' });
        }
    }, [template]);
    
    if (!isOpen) return null;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData as EmailTemplate | Omit<EmailTemplate, 'id'>);
        onClose();
    };
    
    const handleDelete = () => {
        if (template && window.confirm('Are you sure you want to delete this template?')) {
            onDelete(template.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
            <div className="bg-card rounded-2xl shadow-xl p-8 w-full max-w-2xl">
                <h2 className="text-2xl font-bold mb-6 text-dark">{template ? 'Edit Template' : 'Create New Template'}</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <InputField label="Template Name" name="name" value={formData.name || ''} onChange={handleChange} />
                    <InputField label="Subject" name="subject" value={formData.subject || ''} onChange={handleChange} />
                     <div>
                        <label className="block text-sm font-medium text-medium">Body</label>
                        <textarea name="body" value={formData.body || ''} onChange={handleChange} rows={10} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary"></textarea>
                        <p className="text-xs text-medium mt-1">Use placeholders like [Contact Name] and [Company Name].</p>
                    </div>
                    <div className="flex justify-between items-center pt-4">
                        <div>
                            {template && (
                                <button type="button" onClick={handleDelete} className="flex items-center px-4 py-2 text-sm font-medium text-red-600 rounded-lg hover:bg-red-50">
                                    <TrashIcon className="w-4 h-4 mr-1.5" /> Delete
                                </button>
                            )}
                        </div>
                        <div className="flex space-x-4">
                            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-100 text-dark rounded-lg hover:bg-gray-200">Cancel</button>
                            <button type="submit" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-focus">Save Template</button>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

const InputField = ({ label, name, value, onChange }: { label: string, name: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }) => (
    <div>
        <label className="block text-sm font-medium text-medium">{label}</label>
        <input type="text" name={name} value={value} onChange={onChange} className="mt-1 block w-full border border-gray-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary" required />
    </div>
);


const EmailTemplatesPage = () => {
    const [templates, setTemplates] = useState<EmailTemplate[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedTemplate, setSelectedTemplate] = useState<EmailTemplate | null>(null);

    const fetchTemplates = useCallback(async () => {
        const data = await getEmailTemplates();
        setTemplates(data);
    }, []);

    useEffect(() => {
        fetchTemplates();
    }, [fetchTemplates]);


    const handleSaveTemplate = async (templateData: EmailTemplate | Omit<EmailTemplate, 'id'>) => {
        if ('id' in templateData) {
            await updateEmailTemplate(templateData as EmailTemplate);
        } else {
            await addEmailTemplate(templateData as Omit<EmailTemplate, 'id'>);
        }
        fetchTemplates();
    };

    const handleDeleteTemplate = async (templateId: string) => {
        await deleteEmailTemplate(templateId);
        fetchTemplates();
    };

    const openModal = (template: EmailTemplate | null = null) => {
        setSelectedTemplate(template);
        setIsModalOpen(true);
    };
    
    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 mb-6">
                <h1 className="text-3xl font-bold text-dark">Email Templates</h1>
                <button onClick={() => openModal()} className="w-full sm:w-auto px-5 py-2.5 bg-primary text-white rounded-lg shadow-sm hover:bg-primary-focus transition duration-300 flex items-center justify-center font-semibold">
                    <PlusIcon className="w-5 h-5 mr-2" /> Create Template
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {templates.map((template) => (
                    <div key={template.id} className="bg-card rounded-2xl shadow-soft border border-gray-200/50 flex flex-col">
                        <div className="p-5">
                            <h3 className="font-bold text-dark">{template.name}</h3>
                            <p className="text-sm text-medium mt-1 truncate">Subject: {template.subject}</p>
                        </div>
                        <div className="p-5 bg-gray-50 border-t border-gray-100 flex-grow">
                             <p className="text-sm text-gray-600 line-clamp-4">{template.body}</p>
                        </div>
                        <div className="p-3 border-t border-gray-100 text-right">
                             <button onClick={() => openModal(template)} className="text-dark hover:underline font-semibold text-sm">
                                View / Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>
            
            <TemplateModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSaveTemplate} template={selectedTemplate} onDelete={handleDeleteTemplate} />
        </div>
    );
};

const PlusIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>;
const TrashIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);

export default EmailTemplatesPage;
