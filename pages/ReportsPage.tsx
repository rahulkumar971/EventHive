import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getReportCharts } from '../services/apiService';

const ChartContainer = ({ title, children }: { title: string; children: React.ReactNode }) => (
    <div className="bg-white p-6 rounded-xl border border-gray-200/80">
        <h3 className="text-lg font-semibold text-dark mb-4">{title}</h3>
        <div className="h-80">
            {children}
        </div>
    </div>
);

const ReportsPage = () => {
    const [monthlyLeadsData, setMonthlyLeadsData] = useState([]);
    const [eventRevenueData, setEventRevenueData] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            const data = await getReportCharts();
            setMonthlyLeadsData(data.monthlyLeadsData);
            setEventRevenueData(data.eventRevenueData);
        };
        fetchData();
    }, []);

    return (
        <div>
            <h1 className="text-3xl font-bold text-dark mb-6">Reports & Analytics</h1>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartContainer title="Monthly Lead Generation">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={monthlyLeadsData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Line type="monotone" dataKey="leads" name="New Leads" stroke="#111827" strokeWidth={2} activeDot={{ r: 8 }} />
                            <Line type="monotone" dataKey="closed" name="Closed Leads" stroke="#6B7280" strokeWidth={2} />
                        </LineChart>
                    </ResponsiveContainer>
                </ChartContainer>

                <ChartContainer title="Quarterly Event Revenue">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={eventRevenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip formatter={(value: number) => `$${value.toLocaleString()}`} />
                            <Legend />
                            <Bar dataKey="revenue" fill="#111827" />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </div>
        </div>
    );
};

export default ReportsPage;
