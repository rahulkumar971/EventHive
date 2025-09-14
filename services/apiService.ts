// services/apiService.ts
import { supabase } from '../supabaseClient.js';
import { 
    Lead, Event, Task, User, Contact, Deal, Proposal, EmailTemplate, LeadStatus, EventStatus, DealStage 
} from '../types';

// --- API Service using Supabase ---

// Leads API
export const getLeads = async (): Promise<Lead[]> => {
    const { data, error } = await supabase.from('leads').select('*');
    if (error) console.error('Error fetching leads:', error);
    return data || [];
};
export const addLead = async (lead: Omit<Lead, 'id'>): Promise<Lead | null> => {
    const { data, error } = await supabase.from('leads').insert([lead]).select();
    if (error) console.error('Error adding lead:', error);
    return data ? data[0] : null;
};
export const updateLead = async (updatedLead: Lead): Promise<Lead | null> => {
    const { data, error } = await supabase.from('leads').update(updatedLead).eq('id', updatedLead.id).select();
    if (error) console.error('Error updating lead:', error);
    return data ? data[0] : null;
};
export const deleteLead = async (leadId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('leads').delete().eq('id', leadId);
    if (error) console.error('Error deleting lead:', error);
    return { success: !error };
};

// Events API
export const getEvents = async (): Promise<Event[]> => {
    const { data, error } = await supabase.from('events').select('*');
    if (error) console.error('Error fetching events:', error);
    return data || [];
};
export const addEvent = async (event: Omit<Event, 'id'>): Promise<Event | null> => {
    const { data, error } = await supabase.from('events').insert([event]).select();
    if (error) console.error('Error adding event:', error);
    return data ? data[0] : null;
};
export const updateEvent = async (updatedEvent: Event): Promise<Event | null> => {
    const { data, error } = await supabase.from('events').update(updatedEvent).eq('id', updatedEvent.id).select();
    if (error) console.error('Error updating event:', error);
    return data ? data[0] : null;
};
export const deleteEvent = async (eventId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('events').delete().eq('id', eventId);
    if (error) console.error('Error deleting event:', error);
    return { success: !error };
};

// Tasks API
export const getTasks = async (): Promise<Task[]> => {
    const { data, error } = await supabase.from('tasks').select('*');
    if (error) console.error('Error fetching tasks:', error);
    return data || [];
};
export const addTask = async (task: Omit<Task, 'id'>): Promise<Task | null> => {
    const { data, error } = await supabase.from('tasks').insert([task]).select();
    if (error) console.error('Error adding task:', error);
    return data ? data[0] : null;
};
export const updateTask = async (updatedTask: Task): Promise<Task | null> => {
    const { data, error } = await supabase.from('tasks').update(updatedTask).eq('id', updatedTask.id).select();
    if (error) console.error('Error updating task:', error);
    return data ? data[0] : null;
};
export const deleteTask = async (taskId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('tasks').delete().eq('id', taskId);
    if (error) console.error('Error deleting task:', error);
    return { success: !error };
};

// Contacts API
export const getContacts = async (): Promise<Contact[]> => {
    const { data, error } = await supabase.from('contacts').select('*');
    if (error) console.error('Error fetching contacts:', error);
    return data || [];
};
export const addContact = async (contact: Omit<Contact, 'id'>): Promise<Contact | null> => {
    const newContactData = { ...contact, avatar: `https://picsum.photos/seed/${Date.now()}/100` };
    const { data, error } = await supabase.from('contacts').insert([newContactData]).select();
    if (error) console.error('Error adding contact:', error);
    return data ? data[0] : null;
};
export const updateContact = async (updatedContact: Contact): Promise<Contact | null> => {
    const { data, error } = await supabase.from('contacts').update(updatedContact).eq('id', updatedContact.id).select();
    if (error) console.error('Error updating contact:', error);
    return data ? data[0] : null;
};
export const deleteContact = async (contactId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('contacts').delete().eq('id', contactId);
    if (error) console.error('Error deleting contact:', error);
    return { success: !error };
};

// Deals API
export const getDeals = async (): Promise<Deal[]> => {
    const { data, error } = await supabase.from('deals').select('*');
    if (error) console.error('Error fetching deals:', error);
    return data || [];
};
export const addDeal = async (deal: Omit<Deal, 'id'>): Promise<Deal | null> => {
    const { data, error } = await supabase.from('deals').insert([deal]).select();
    if (error) console.error('Error adding deal:', error);
    return data ? data[0] : null;
};
export const updateDeal = async (updatedDeal: Deal): Promise<Deal | null> => {
    const { data, error } = await supabase.from('deals').update(updatedDeal).eq('id', updatedDeal.id).select();
    if (error) console.error('Error updating deal:', error);
    return data ? data[0] : null;
};
export const deleteDeal = async (dealId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('deals').delete().eq('id', dealId);
    if (error) console.error('Error deleting deal:', error);
    return { success: !error };
};

// Proposals API
export const getProposals = async (): Promise<Proposal[]> => {
    const { data, error } = await supabase.from('proposals').select('*');
    if (error) console.error('Error fetching proposals:', error);
    return data || [];
};
export const addProposal = async (proposal: Omit<Proposal, 'id'>): Promise<Proposal | null> => {
    const { data, error } = await supabase.from('proposals').insert([proposal]).select();
    if (error) console.error('Error adding proposal:', error);
    return data ? data[0] : null;
};
export const updateProposal = async (updatedProposal: Proposal): Promise<Proposal | null> => {
    const { data, error } = await supabase.from('proposals').update(updatedProposal).eq('id', updatedProposal.id).select();
    if (error) console.error('Error updating proposal:', error);
    return data ? data[0] : null;
};
export const deleteProposal = async (proposalId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('proposals').delete().eq('id', proposalId);
    if (error) console.error('Error deleting proposal:', error);
    return { success: !error };
};

// Email Templates API
export const getEmailTemplates = async (): Promise<EmailTemplate[]> => {
    const { data, error } = await supabase.from('email_templates').select('*');
    if (error) console.error('Error fetching templates:', error);
    return data || [];
};
export const addEmailTemplate = async (template: Omit<EmailTemplate, 'id'>): Promise<EmailTemplate | null> => {
    const { data, error } = await supabase.from('email_templates').insert([template]).select();
    if (error) console.error('Error adding template:', error);
    return data ? data[0] : null;
};
export const updateEmailTemplate = async (updatedTemplate: EmailTemplate): Promise<EmailTemplate | null> => {
    const { data, error } = await supabase.from('email_templates').update(updatedTemplate).eq('id', updatedTemplate.id).select();
    if (error) console.error('Error updating template:', error);
    return data ? data[0] : null;
};
export const deleteEmailTemplate = async (templateId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('email_templates').delete().eq('id', templateId);
    if (error) console.error('Error deleting template:', error);
    return { success: !error };
};

// Users / Team API
export const getUsers = async (): Promise<User[]> => {
    const { data, error } = await supabase.from('users').select('*');
    if (error) console.error('Error fetching users:', error);
    return data || [];
};
export const inviteUser = async (email: string): Promise<User | null> => {
    const newUser: Omit<User, 'id'> = {
        name: email.split('@')[0],
        email: email,
        role: 'Member'
    };
    const { data, error } = await supabase.from('users').insert([newUser]).select();
    if (error) console.error('Error inviting user:', error);
    return data ? data[0] : null;
};
export const removeUser = async (userId: string): Promise<{ success: boolean }> => {
    const { error } = await supabase.from('users').delete().eq('id', userId);
    if (error) console.error('Error removing user:', error);
    return { success: !error };
};


// ==================================================================
// === NEW, UPDATED DASHBOARD FUNCTIONS USING REAL DATABASE DATA ====
// ==================================================================

export const getDashboardStats = async () => {
    // Count events with 'Completed' status
    const { count: eventsCompleted, error: eventsError } = await supabase
        .from('events')
        .select('*', { count: 'exact', head: true })
        .eq('status', EventStatus.Completed);

    // Count leads that are not 'Closed'
    const { count: activeLeads, error: leadsError } = await supabase
        .from('leads')
        .select('*', { count: 'exact', head: true })
        .neq('status', LeadStatus.Closed);

    if (eventsError) console.error('Error counting events:', eventsError);
    if (leadsError) console.error('Error counting leads:', leadsError);

    return {
        eventsCompleted: eventsCompleted || 0,
        activeLeads: activeLeads || 0,
    };
};

export const getDashboardCharts = async () => {
    // Get the 7 most recent leads for the line chart
    const { data: leads, error: leadsError } = await supabase
        .from('leads')
        .select('name, aiScore')
        .order('created_at', { ascending: false })
        .limit(7);

    // Get all deals that have been won for the bar chart
    const { data: deals, error: dealsError } = await supabase
        .from('deals')
        .select('name, value')
        .eq('stage', DealStage.ClosedWon);

    if (leadsError) console.error('Error fetching recent leads:', leadsError);
    if (dealsError) console.error('Error fetching won deals:', dealsError);

    // Format the data for the charts
    const leadsData = (leads || []).map(lead => ({
        name: lead.name,
        value: lead.aiScore,
    })).reverse(); // reverse to show oldest first

    const revenueData = (deals || []).map(deal => ({
        name: deal.name,
        revenue: deal.value,
    }));
    
    return { leadsData, revenueData };
};


// This is for the Reports page, which can also be updated later
export const getReportCharts = async () => {
    const { data: deals, error: dealsError } = await supabase
        .from('deals')
        .select('name, value')
        .eq('stage', DealStage.ClosedWon)
        .limit(10);

    if (dealsError) console.error('Error fetching won deals for reports:', dealsError);
    
    // Using dummy data for leads for now as it's more complex
    const monthlyLeadsData = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(month => ({
        name: month,
        leads: Math.floor(Math.random() * 50) + 40,
        closed: Math.floor(Math.random() * 30) + 15,
    }));
    
    const eventRevenueData = (deals || []).map(deal => ({
        name: deal.name,
        revenue: deal.value,
    }));

    return { monthlyLeadsData, eventRevenueData };
};