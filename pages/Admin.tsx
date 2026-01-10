
import React from 'react';
import { LucideUsers, LucideTrendingUp, LucideSettings, LucideFileSignature, LucideAlertCircle } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

const dummyData = [
  { name: 'Mon', users: 4000, revenue: 2400 },
  { name: 'Tue', users: 3000, revenue: 1398 },
  { name: 'Wed', users: 2000, revenue: 9800 },
  { name: 'Thu', users: 2780, revenue: 3908 },
  { name: 'Fri', users: 1890, revenue: 4800 },
  { name: 'Sat', users: 2390, revenue: 3800 },
  { name: 'Sun', users: 3490, revenue: 4300 },
];

const Admin: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500">System overview and platform performance.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-lg font-semibold text-sm hover:bg-slate-50">
            <LucideSettings className="w-4 h-4" />
            Global Settings
          </button>
          <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:bg-blue-700">
            Export Report
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-4 gap-6 mb-10">
        <StatCard title="Total Users" value="54,231" trend="+12%" icon={<LucideUsers className="w-5 h-5" />} />
        <StatCard title="Monthly Revenue" value="$28,400" trend="+5.4%" icon={<LucideTrendingUp className="w-5 h-5 text-emerald-600" />} />
        <StatCard title="Active CVs" value="128,092" trend="+18%" icon={<LucideFileSignature className="w-5 h-5 text-indigo-600" />} />
        <StatCard title="System Alerts" value="0" trend="Clear" icon={<LucideAlertCircle className="w-5 h-5 text-slate-400" />} />
      </div>

      <div className="grid lg:grid-cols-2 gap-8 mb-10">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">User Growth (Last 7 Days)</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={dummyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Area type="monotone" dataKey="users" stroke="#2563eb" fill="#dbeafe" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">Revenue Analysis</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={dummyData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Bar dataKey="revenue" fill="#10b981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Recent Activity</h3>
          <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <th className="px-6 py-4">User</th>
                <th className="px-6 py-4">Tier</th>
                <th className="px-6 py-4">Activity</th>
                <th className="px-6 py-4">Time</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <ActivityRow name="Alex Johnson" tier="Pro" action="Optimized 3 CVs" time="2 mins ago" status="Success" />
              <ActivityRow name="Sarah Parker" tier="Free" action="Generated Cover Letter" time="15 mins ago" status="Success" />
              <ActivityRow name="Mike Ross" tier="Pro" action="Downloaded PDF" time="1 hour ago" status="Success" />
              <ActivityRow name="Donna Paulsen" tier="Pro" action="Created Profile" time="3 hours ago" status="Success" />
              <ActivityRow name="Harvey Specter" tier="Pro" action="Subscription Renewed" time="5 hours ago" status="Success" />
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, trend, icon }: any) => (
  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
    <div className="flex items-center justify-between mb-4">
      <div className="bg-slate-50 p-2 rounded-lg">{icon}</div>
      <span className={`text-xs font-bold px-2 py-1 rounded-full ${trend.startsWith('+') ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-500'}`}>{trend}</span>
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <p className="text-2xl font-bold text-slate-900">{value}</p>
  </div>
);

const ActivityRow = ({ name, tier, action, time, status }: any) => (
  <tr className="hover:bg-slate-50 transition-colors">
    <td className="px-6 py-4 font-semibold text-slate-900">{name}</td>
    <td className="px-6 py-4">
      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${tier === 'Pro' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>{tier}</span>
    </td>
    <td className="px-6 py-4 text-slate-600 text-sm">{action}</td>
    <td className="px-6 py-4 text-slate-400 text-sm">{time}</td>
    <td className="px-6 py-4">
      <div className="flex items-center gap-1.5 text-emerald-600 font-bold text-xs">
        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
        {status}
      </div>
    </td>
  </tr>
);

export default Admin;
