// FIX: Removed a circular import statement that was causing declaration conflicts.
// The file was attempting to import types from itself.

export enum LeadStatus {
    Cold = 'Cold',
    Warm = 'Warm',
    Hot = 'Hot',
    Closed = 'Closed',
}

export interface Lead {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    status: LeadStatus;
    lastContacted: string;
    aiScore: number;
    notes: string;
}

export enum EventStatus {
    Pending = 'Pending',
    InProgress = 'In Progress',
    Completed = 'Completed',
    Cancelled = 'Cancelled',
}

export type ReminderOption = 'None' | '1 hour before' | '1 day before' | '2 days before';

export interface Event {
    id: string;
    name: string;
    client: string;
    date: string;
    time: string;
    location: string;
    status: EventStatus;
    team: string[];
    reminder?: ReminderOption;
}

export enum TaskStatus {
    ToDo = 'To Do',
    InProgress = 'In Progress',
    Completed = 'Completed',
}

export enum TaskPriority {
    Low = 'Low',
    Medium = 'Medium',
    High = 'High',
}

export interface Task {
    id: string;
    title: string;
    status: TaskStatus;
    priority: TaskPriority;
    deadline: string;
    assignee?: string;
    relatedEvent?: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: 'Admin' | 'Member';
}

export type ContactCategory = 'Employee' | 'Partner' | 'Customer';

export interface Contact {
    id: string;
    name: string;
    company: string;
    email: string;
    phone: string;
    avatar: string;
    category: ContactCategory;
}

export enum DealStage {
    Prospecting = 'Prospecting',
    Proposal = 'Proposal',
    Negotiation = 'Negotiation',
    ClosedWon = 'Closed - Won',
    ClosedLost = 'Closed - Lost',
}

export interface Deal {
    id: string;
    name: string;
    company: string;
    value: number;
    stage: DealStage;
    closeDate: string;
}

export enum ProposalStatus {
    Draft = 'Draft',
    Sent = 'Sent',
    Accepted = 'Accepted',
    Declined = 'Declined',
}

export interface Proposal {
    id: string;
    title: string;
    client: string;
    status: ProposalStatus;
    value: number;
    sentDate: string;
    event: string;
}

export interface EmailTemplate {
    id: string;
    name: string;
    subject: string;
    body: string;
}