import { Lead, LeadStatus, Event, EventStatus, Task, TaskStatus, TaskPriority, User, Contact, ContactCategory, Deal, DealStage, Proposal, ProposalStatus, EmailTemplate } from '../types';

export const mockLeads: Lead[] = [
    { id: '1', name: 'John Doe', company: 'Innovate Inc.', email: 'john.doe@innovate.com', phone: '123-456-7890', status: LeadStatus.Warm, lastContacted: '2023-10-26', aiScore: 85, notes: 'Interested in Q4 event sponsorship.' },
    { id: '2', name: 'Jane Smith', company: 'Solutions Co.', email: 'jane.smith@solutions.co', phone: '234-567-8901', status: LeadStatus.Hot, lastContacted: '2023-10-28', aiScore: 92, notes: 'Follow up on proposal.' },
    { id: '3', name: 'Peter Jones', company: 'Creative LLC', email: 'peter.jones@creative.llc', phone: '345-678-9012', status: LeadStatus.Cold, lastContacted: '2023-09-15', aiScore: 45, notes: 'Initial outreach.' },
    { id: '4', name: 'Mary Johnson', company: 'Tech Forward', email: 'mary.j@techforward.com', phone: '456-789-0123', status: LeadStatus.Closed, lastContacted: '2023-10-20', aiScore: 78, notes: 'Contract signed.' },
];

export const mockEvents: Event[] = [
    { id: '101', name: 'Annual Tech Summit', client: 'Innovate Inc.', date: '2023-11-15', time: '09:00 AM', location: 'Grand Convention Center', status: EventStatus.InProgress, team: ['Alice', 'Bob'], reminder: '2 days before' },
    { id: '102', name: 'Q4 Product Launch', client: 'Solutions Co.', date: '2023-12-05', time: '02:00 PM', location: 'Solutions HQ', status: EventStatus.InProgress, team: ['Charlie', 'Dana'], reminder: '1 day before' },
    { id: '103', name: 'Creative Workshop', client: 'Creative LLC', date: '2023-11-20', time: '10:00 AM', location: 'Online', status: EventStatus.Pending, team: ['Alice'], reminder: 'None' },
    { id: '104', name: 'Holiday Gala', client: 'Tech Forward', date: '2023-12-22', time: '07:00 PM', location: 'The Ritz Carlton', status: EventStatus.Completed, team: ['Bob', 'Dana'] },
];

export const mockTasks: Task[] = [
    { id: '201', title: 'Send proposal to Jane Smith', status: TaskStatus.InProgress, priority: TaskPriority.High, deadline: '2023-10-30', assignee: 'Alice', relatedEvent: 'Q4 Product Launch' },
    { id: '202', title: 'Book venue for Tech Summit', status: TaskStatus.Completed, priority: TaskPriority.High, deadline: '2023-10-15', assignee: 'Bob' },
    { id: '203', title: 'Draft workshop agenda', status: TaskStatus.ToDo, priority: TaskPriority.Medium, deadline: '2023-11-01', assignee: 'Alice', relatedEvent: 'Creative Workshop' },
    { id: '204', title: 'Follow up with cold leads', status: TaskStatus.ToDo, priority: TaskPriority.Low, deadline: '2023-11-05', assignee: 'Charlie' },
    { id: '205', title: 'Finalize guest list for Gala', status: TaskStatus.InProgress, priority: TaskPriority.Medium, deadline: '2023-12-01', assignee: 'Dana', relatedEvent: 'Holiday Gala' },
];

export const mockUsers: User[] = [
    { id: 'u1', name: 'Alice', email: 'alice@synergy.com', role: 'Admin' },
    { id: 'u2', name: 'Bob', email: 'bob@synergy.com', role: 'Member' },
    { id: 'u3', name: 'Charlie', email: 'charlie@synergy.com', role: 'Member' },
    { id: 'u4', name: 'Dana', email: 'dana@synergy.com', role: 'Member' },
];

export const mockContacts: Contact[] = [
    { id: 'c1', name: 'Alex Green', company: 'Innovate Inc.', email: 'alex.g@innovate.com', phone: '555-0101', avatar: 'https://picsum.photos/seed/alex/100', category: 'Customer' },
    { id: 'c2', name: 'Brenda Blue', company: 'Solutions Co.', email: 'brenda.b@solutions.co', phone: '555-0102', avatar: 'https://picsum.photos/seed/brenda/100', category: 'Partner' },
    { id: 'c3', name: 'Charlie Brown', company: 'Creative LLC', email: 'charlie.b@creative.llc', phone: '555-0103', avatar: 'https://picsum.photos/seed/charlie/100', category: 'Customer' },
    { id: 'c4', name: 'Diana Prince', company: 'Tech Forward', email: 'diana.p@techforward.com', phone: '555-0104', avatar: 'https://picsum.photos/seed/diana/100', category: 'Employee' },
    { id: 'c5', name: 'Edward Nygma', company: 'Innovate Inc.', email: 'edward.n@innovate.com', phone: '555-0105', avatar: 'https://picsum.photos/seed/edward/100', category: 'Partner' },
    { id: 'c6', name: 'Fiona Glenanne', company: 'Solutions Co.', email: 'fiona.g@solutions.co', phone: '555-0106', avatar: 'https://picsum.photos/seed/fiona/100', category: 'Employee' },
];

export const mockDeals: Deal[] = [
    { id: 'd1', name: 'Tech Summit Sponsorship', company: 'Innovate Inc.', value: 15000, stage: DealStage.Proposal, closeDate: '2023-11-30' },
    { id: 'd2', name: 'Q4 Launch Event Management', company: 'Solutions Co.', value: 25000, stage: DealStage.Negotiation, closeDate: '2023-11-25' },
    { id: 'd3', name: 'Creative Workshop Series', company: 'Creative LLC', value: 8000, stage: DealStage.Prospecting, closeDate: '2023-12-15' },
    { id: 'd4', name: 'Holiday Gala Planning', company: 'Tech Forward', value: 22000, stage: DealStage.ClosedWon, closeDate: '2023-10-20' },
    { id: 'd5', name: 'New Year Event Catering', company: 'Foodies United', value: 12000, stage: DealStage.ClosedLost, closeDate: '2023-10-25' },
];

export const mockProposals: Proposal[] = [
    { id: 'p1', title: 'Tech Summit Gold Sponsorship Package', client: 'Innovate Inc.', status: ProposalStatus.Sent, value: 15000, sentDate: '2023-10-20', event: 'Annual Tech Summit' },
    { id: 'p2', title: 'Full-Service Event Management for Q4 Launch', client: 'Solutions Co.', status: ProposalStatus.Draft, value: 25000, sentDate: '2023-10-28', event: 'Q4 Product Launch' },
    { id: 'p3', title: 'Annual Holiday Gala Coordination', client: 'Tech Forward', status: ProposalStatus.Accepted, value: 22000, sentDate: '2023-09-15', event: 'Holiday Gala' },
    { id: 'p4', title: 'Catering Services for NYE Party', client: 'Foodies United', status: ProposalStatus.Declined, value: 12000, sentDate: '2023-10-18', event: 'New Year Event' },
];

export const mockEmailTemplates: EmailTemplate[] = [
    { id: 'et1', name: 'Initial Outreach', subject: 'Following Up: Event Opportunities with [Company Name]', body: 'Hi [Contact Name],\n\nHope you are well. I wanted to follow up on our recent discussion regarding potential event collaborations. We have a few upcoming opportunities that I believe would be a great fit for [Company Name].\n\nAre you free for a quick chat next week?\n\nBest,\n[Your Name]' },
    { id: 'et2', name: 'Proposal Follow-Up', subject: 'Checking In: Proposal for [Event Name]', body: 'Hi [Contact Name],\n\nJust wanted to follow up on the proposal I sent over last week for the [Event Name].\n\nPlease let me know if you have any questions or if there is any additional information I can provide.\n\nBest,\n[Your Name]' },
    { id: 'et3', name: 'Post-Event Thank You', subject: 'Thank you for attending the [Event Name]!', body: 'Hi [Contact Name],\n\nThank you for being a part of the [Event Name]! We hope you had a fantastic time. We truly appreciate your contribution to making this event a success.\n\nWe look forward to seeing you at our next event!\n\nCheers,\nThe [Your Company] Team' },
];