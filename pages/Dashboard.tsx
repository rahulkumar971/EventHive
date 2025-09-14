import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getDashboardStats, getDashboardCharts, getEvents } from '../services/apiService';
import { Event } from '../types';

const Card = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <div className={`bg-card p-6 rounded-2xl shadow-soft ${className}`}>
    {children}
  </div>
);

const WelcomeCard = () => (
  <Card className="flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-4">
    <div>
      <h1 className="text-2xl sm:text-3xl font-bold text-dark">Hello Morgan!</h1>
      <p className="text-medium mt-1">It's good to see you again.</p>
    </div>
    {/* Removed the placeholder profile picture div */}
  </Card>
);

const StatCard = ({ value, label }: { value: string; label: string }) => (
  <Card>
    <p className="text-4xl font-bold text-dark">{value}</p>
    <p className="text-medium mt-1">{label}</p>
  </Card>
);

const UpcomingEventItem = ({ event }: { event: Event }) => (
  <div className="flex flex-wrap items-center justify-between gap-y-2 py-3">
    <div className="flex items-center space-x-4">
      <div className="bg-gray-100 p-3 rounded-lg">
        <EventsIcon className="w-5 h-5 text-dark" />
      </div>
      <div className="flex-1">
        <p className="font-semibold text-dark">{event.name}</p>
        <p className="text-sm text-medium">{event.client}</p>
      </div>
    </div>
    <div className="flex items-center space-x-4 w-full sm:w-auto justify-end">
      <div className="text-right">
        <p className="text-sm text-dark font-medium">
          {new Date(event.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
        </p>
        <p className="text-sm text-medium">{event.time}</p>
      </div>
      <Link
        to="/events"
        className="px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-focus transition"
      >
        View
      </Link>
    </div>
  </div>
);

const ReminderItem = ({ event }: { event: Event }) => (
  <div className="flex items-center space-x-4 py-3">
    <div className="bg-yellow-100 p-3 rounded-lg">
      <BellIcon className="w-5 h-5 text-yellow-600" />
    </div>
    <div className="flex-1">
      <p className="font-semibold text-dark">Reminder for "{event.name}"</p>
      <p className="text-sm text-medium">{event.reminder}</p>
    </div>
  </div>
);

const UpgradeCard = () => (
  <Card className="flex flex-col items-center text-center">
    <div className="w-24 h-24 mb-4">
      <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
        <path
          fill="#E5E7EB"
          d="M47.2,-64.5C61.2,-58.8,72.6,-46.3,77,-31.9C81.4,-17.5,78.8,-1.2,71.6,12.2C64.4,25.6,52.6,36.2,40.7,46.4C28.8,56.6,16.8,66.5,2,64.9C-12.8,63.3,-30.4,50.2,-44.6,37.1C-58.8,24,-70.6,10.9,-74.4,-4.8C-78.2,-20.5,-74,-38.7,-62.9,-49.2C-51.8,-59.7,-33.7,-62.5,-18.2,-65.1C-2.7,-67.7,10.2,-70.2,24.4,-70.8C38.6,-71.4,53.1,-70.2,47.2,-64.5Z"
          transform="translate(100 100)"
        />
      </svg>
    </div>
    <h3 className="text-lg font-bold text-dark">Unlock More Features!</h3>
    <p className="text-medium text-sm mt-1">Upgrade to premium for advanced analytics and reports.</p>
    <Link
      to="/settings"
      className="w-full mt-4 px-4 py-2 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-focus transition block"
    >
      Go Premium
    </Link>
  </Card>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ eventsCompleted: 0, activeLeads: 0 });
  const [leadsData, setLeadsData] = useState<any[]>([]);
  const [revenueData, setRevenueData] = useState<any[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      const [statsData, chartsData, eventsData] = await Promise.all([
        getDashboardStats(),
        getDashboardCharts(),
        getEvents(),
      ]);
      setStats(statsData);
      setLeadsData(chartsData.leadsData);
      setRevenueData(chartsData.revenueData);
      setEvents(eventsData);
    };
    fetchData();
  }, []);

  const upcomingEvents = events
    .filter((e) => new Date(e.date) > new Date())
    .slice(0, 3);

  const upcomingReminders = events
    .filter((e) => {
      const eventDate = new Date(e.date);
      const today = new Date();
      return eventDate > today && e.reminder && e.reminder !== 'None';
    })
    .slice(0, 3);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      <div className="lg:col-span-2">
        <WelcomeCard />
      </div>
      <StatCard value={String(stats.eventsCompleted)} label="Events Completed" />
      <StatCard value={String(stats.activeLeads)} label="Active Leads" />

      <div className="lg:col-span-2">
        <Card>
          <h3 className="font-semibold text-dark mb-4">Lead Statistics</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={leadsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }}
                />
                <Line
                  type="monotone"
                  dataKey="value"
                  stroke="#111827"
                  strokeWidth={3}
                  dot={{ r: 5, strokeWidth: 2, fill: '#ffffff' }}
                  activeDot={{ r: 8, fill: '#111827' }}
                  name="New Leads"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <h3 className="font-semibold text-dark mb-4">Quarterly Event Revenue</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#6B7280', fontSize: 12 }}
                  tickFormatter={(value) => `$${Number(value) / 1000}k`}
                />
                <Tooltip
                  formatter={(value: number) => `$${value.toLocaleString()}`}
                  cursor={{ fill: '#F9FAFB' }}
                  contentStyle={{ backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '0.5rem' }}
                />
                <Bar dataKey="revenue" fill="#111827" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <h3 className="font-semibold text-dark mb-2">Upcoming Events</h3>
          <div className="divide-y divide-gray-100">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => <UpcomingEventItem key={event.id} event={event} />)
            ) : (
              <p className="text-center text-medium py-4">No upcoming events.</p>
            )}
          </div>
        </Card>
      </div>

      <div className="lg:col-span-2">
        <Card>
          <h3 className="font-semibold text-dark mb-2">Event Reminders</h3>
          <div className="divide-y divide-gray-100">
            {upcomingReminders.length > 0 ? (
              upcomingReminders.map((event) => <ReminderItem key={event.id} event={event} />)
            ) : (
              <p className="text-center text-medium py-4">No active reminders.</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
};

const EventsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor">
    <path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z" />
  </svg>
);

const BellIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6 6 0 10-12 0v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
  </svg>
);

export default Dashboard;
