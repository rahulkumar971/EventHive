import React, { useState, Fragment } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation, Navigate, Link } from 'react-router-dom';
import { SIDEBAR_LINKS } from './constants';
import Dashboard from './pages/Dashboard';
import LeadsPage from './pages/LeadsPage';
import DealsPage from './pages/DealsPage';
import ProposalsPage from './pages/ProposalsPage';
import EmailTemplatesPage from './pages/EmailTemplatesPage';
import EventsPage from './pages/EventsPage';
import TasksPage from './pages/TasksPage';
import AIAssistantPage from './pages/AIAssistantPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import CalendarPage from './pages/CalendarPage';
import ContactsPage from './pages/ContactsPage';

const Header = ({ toggleSidebar, onLogout }: { toggleSidebar: () => void, onLogout: () => void }) => {
    const [isDropdownOpen, setDropdownOpen] = useState(false);

    return (
        <header className="absolute top-0 left-0 right-0 z-20">
            <div className="mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-24">
                    <div className="flex items-center">
                        <button onClick={toggleSidebar} className="lg:hidden mr-4 text-medium hover:text-dark">
                            <MenuIcon />
                        </button>
                    </div>
                    <div className="flex items-center space-x-4">
                        <div className="relative">
                            <input type="text" placeholder="Search..." className="hidden md:block w-64 pl-10 pr-4 py-2 rounded-lg bg-card border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/50" />
                             <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 hidden md:block" />
                        </div>
                        <button className="p-2 rounded-full text-medium hover:bg-gray-100 hover:text-dark">
                            <BellIcon />
                        </button>
                        <div className="relative">
                            <button onClick={() => setDropdownOpen(!isDropdownOpen)} className="focus:outline-none block">
                                <img className="h-10 w-10 rounded-full object-cover" src="https://picsum.photos/100" alt="User" />
                            </button>
                            {isDropdownOpen && (
                                <div 
                                    className="absolute right-0 mt-2 w-48 bg-card rounded-lg overflow-hidden shadow-xl z-10 border border-gray-100"
                                    onMouseLeave={() => setDropdownOpen(false)}
                                >
                                    <Link 
                                        to="/settings" 
                                        onClick={() => setDropdownOpen(false)}
                                        className="block px-4 py-2 text-sm text-medium hover:bg-gray-100 hover:text-dark"
                                    >
                                        Profile
                                    </Link>
                                    <button 
                                        onClick={() => {
                                            setDropdownOpen(false);
                                            onLogout();
                                        }}
                                        className="block w-full text-left px-4 py-2 text-sm text-medium hover:bg-gray-100 hover:text-dark"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

const Sidebar = ({ isOpen, setIsOpen }: { isOpen: boolean, setIsOpen: (isOpen: boolean) => void }) => {
    const NavLinkItem = ({ link }: { link: { path: string; label: string; icon: JSX.Element }}) => (
        <NavLink
            to={link.path}
            onClick={() => window.innerWidth < 1024 && setIsOpen(false)}
            end={link.path === '/'}
            title={link.label}
            className={({ isActive }) =>
                `flex flex-col items-center justify-center h-20 rounded-xl transition-colors duration-200 group w-full ${
                    isActive
                        ? 'text-white'
                        : 'text-gray-400 hover:text-white'
                }`
            }
        >
            {React.cloneElement(link.icon, { className: 'w-6 h-6' })}
            <span className="text-xs mt-1.5 text-center">{link.label}</span>
        </NavLink>
    );

    return (
        <>
            <aside className={`fixed lg:relative inset-y-0 left-0 bg-dark w-32 transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 transition-transform duration-300 ease-in-out z-40 lg:rounded-r-3xl flex flex-col items-center`}>
                <div className="flex items-center justify-center h-24 flex-shrink-0">
                    <div className="h-14 w-14 bg-white flex items-center justify-center rounded-2xl">
                        <span className="text-3xl font-bold text-accent">E</span>
                    </div>
                </div>
                <nav className="p-4 space-y-2 flex-1 w-full overflow-y-auto hide-scrollbar">
                    {SIDEBAR_LINKS.flat().map((link, index) => (
                       <NavLinkItem key={link.path} link={link} />
                    ))}
                </nav>
                 <div className="p-4 flex-shrink-0">
                    {/* Placeholder for logout or other bottom icons */}
                </div>
            </aside>
            {isOpen && <div onClick={() => setIsOpen(false)} className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"></div>}
        </>
    );
};

const MainLayout = ({ onLogout }: { onLogout: () => void }) => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    return (
        <div className="flex h-screen bg-light">
            <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
            <div className="flex-1 flex flex-col overflow-hidden relative">
                <Header toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} onLogout={onLogout} />
                <main className="flex-1 overflow-x-hidden overflow-y-auto bg-light pt-24">
                    <div className="container mx-auto px-6 py-8">
                        <Routes>
                            <Route index element={<Dashboard />} />
                            <Route path="leads" element={<LeadsPage />} />
                            <Route path="deals" element={<DealsPage />} />
                            <Route path="proposals" element={<ProposalsPage />} />
                            <Route path="email-templates" element={<EmailTemplatesPage />} />
                            <Route path="contacts" element={<ContactsPage />} />
                            <Route path="events" element={<EventsPage />} />
                            <Route path="calendar" element={<CalendarPage />} />
                            <Route path="tasks" element={<TasksPage />} />
                            <Route path="ai-assistant" element={<AIAssistantPage />} />
                            <Route path="reports" element={<ReportsPage />} />
                            <Route path="settings" element={<SettingsPage />} />
                            <Route path="profile" element={<Navigate to="/settings" replace />} />
                            <Route path="*" element={<Navigate to="/" replace />} />
                        </Routes>
                    </div>
                </main>
            </div>
        </div>
    );
};

const MenuIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" /></svg>;
const BellIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>;
const SearchIcon = (props: React.SVGProps<SVGSVGElement>) => <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>

const App = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false); 

    const handleLogin = () => setIsAuthenticated(true);
    const handleLogout = () => {
        setIsAuthenticated(false);
    }
    
    return (
        <HashRouter>
            <Routes>
                {isAuthenticated ? (
                    <Route path="/*" element={<MainLayout onLogout={handleLogout} />} />
                ) : (
                    <>
                        <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
                        <Route path="/signup" element={<SignupPage onLogin={handleLogin} />} />
                        <Route path="*" element={<Navigate to="/login" replace />} />
                    </>
                )}
            </Routes>
        </HashRouter>
    );
};

export default App;