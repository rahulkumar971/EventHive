
import React, { useState } from 'react';
import { generateEmail, suggestVenues, summarizeNotes } from '../services/geminiService';

const AI_FEATURES = ['Generate Email', 'Suggest Venues', 'Summarize Notes'];

const LoadingSpinner = () => (
    <div className="flex justify-center items-center py-4">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
    </div>
);

const EmailGenerator = () => {
    const [recipient, setRecipient] = useState('');
    const [topic, setTopic] = useState('');
    const [generatedEmail, setGeneratedEmail] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleGenerate = async () => {
        if (!recipient || !topic) return;
        setIsLoading(true);
        setGeneratedEmail('');
        const email = await generateEmail(recipient, topic);
        setGeneratedEmail(email);
        setIsLoading(false);
    };

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark">Generate an Outreach Email</h3>
            <div>
                <label className="block text-sm font-medium text-medium">Recipient Name</label>
                <input type="text" value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="e.g., Jane Smith" className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <div>
                <label className="block text-sm font-medium text-medium">Topic</label>
                <input type="text" value={topic} onChange={e => setTopic(e.target.value)} placeholder="e.g., Event Sponsorship" className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <button onClick={handleGenerate} disabled={isLoading} className="w-full px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-focus disabled:bg-indigo-300">
                {isLoading ? 'Generating...' : 'Generate Email'}
            </button>
            {isLoading && <LoadingSpinner />}
            {generatedEmail && (
                <div className="mt-4 p-4 bg-gray-50 border rounded-lg">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-dark">{generatedEmail}</pre>
                </div>
            )}
        </div>
    );
};

const VenueSuggester = () => {
    const [eventType, setEventType] = useState('');
    const [city, setCity] = useState('');
    const [suggestions, setSuggestions] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSuggest = async () => {
        if (!eventType || !city) return;
        setIsLoading(true);
        setSuggestions([]);
        const result = await suggestVenues(eventType, city);
        setSuggestions(result);
        setIsLoading(false);
    };

    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark">Suggest Event Venues</h3>
            <div>
                <label className="block text-sm font-medium text-medium">Event Type</label>
                <input type="text" value={eventType} onChange={e => setEventType(e.target.value)} placeholder="e.g., Tech Conference" className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <div>
                <label className="block text-sm font-medium text-medium">City</label>
                <input type="text" value={city} onChange={e => setCity(e.target.value)} placeholder="e.g., San Francisco" className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary" />
            </div>
            <button onClick={handleSuggest} disabled={isLoading} className="w-full px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-focus disabled:bg-indigo-300">
                {isLoading ? 'Searching...' : 'Suggest Venues'}
            </button>
             {isLoading && <LoadingSpinner />}
            {suggestions.length > 0 && (
                <div className="mt-4 p-4 bg-gray-50 border rounded-lg">
                    <ul className="list-disc list-inside space-y-2 text-dark">
                        {suggestions.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
            )}
        </div>
    );
};

const NoteSummarizer = () => {
    const [notes, setNotes] = useState('');
    const [summary, setSummary] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    
    const handleSummarize = async () => {
        setIsLoading(true);
        setSummary('');
        const result = await summarizeNotes(notes);
        setSummary(result);
        setIsLoading(false);
    };
    
    return (
        <div className="space-y-4">
            <h3 className="text-xl font-semibold text-dark">Summarize Meeting Notes</h3>
            <div>
                <label className="block text-sm font-medium text-medium">Paste your notes here</label>
                <textarea rows={8} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Client interested in Q4 event..." className="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"></textarea>
            </div>
             <button onClick={handleSummarize} disabled={isLoading} className="w-full px-4 py-2.5 bg-primary text-white rounded-lg hover:bg-primary-focus disabled:bg-indigo-300">
                {isLoading ? 'Summarizing...' : 'Summarize Notes'}
            </button>
            {isLoading && <LoadingSpinner />}
            {summary && (
                <div className="mt-4 p-4 bg-gray-50 border rounded-lg">
                    <pre className="whitespace-pre-wrap font-sans text-sm text-dark">{summary}</pre>
                </div>
            )}
        </div>
    );
};

const AIAssistantPage = () => {
    const [activeTab, setActiveTab] = useState(AI_FEATURES[0]);

    const renderContent = () => {
        switch (activeTab) {
            case 'Generate Email': return <EmailGenerator />;
            case 'Suggest Venues': return <VenueSuggester />;
            case 'Summarize Notes': return <NoteSummarizer />;
            default: return null;
        }
    };

    return (
        <div>
            <h1 className="text-3xl font-bold text-dark mb-6">AI Assistant</h1>
            <div className="bg-white p-6 rounded-xl border border-gray-200/80">
                <div className="border-b border-gray-200/80 mb-6">
                    <div className="overflow-x-auto">
                        <nav className="-mb-px flex space-x-6">
                            {AI_FEATURES.map(tab => (
                                <button key={tab} onClick={() => setActiveTab(tab)} className={`py-3 px-1 border-b-2 font-semibold text-sm whitespace-nowrap ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-medium hover:text-dark hover:border-gray-300'}`}>
                                    {tab}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>
                <div>{renderContent()}</div>
            </div>
        </div>
    );
};

export default AIAssistantPage;