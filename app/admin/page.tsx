'use client';

import { useEffect, useState } from 'react';
import { Users, FileText, FolderOpen, TrendingUp } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { SummaryCard } from '@/components/SummaryCard';
import { adminApi } from '@/lib/adminApi';



export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [registrationTrend, setRegistrationTrend] = useState<any[]>([]);
  const [uploadTrend, setUploadTrend] = useState<any[]>([]);
  const [roleDistribution, setRoleDistribution] = useState<any[]>([]);
  const [statusDistribution, setStatusDistribution] = useState<any[]>([]);
  

  useEffect(() => {
  loadDashboard();
}, []);

const loadDashboard = async () => {
  let dashboard = null;
  let users = null;
  let docs = null;

  try {
    const res = await adminApi.dashboard();
    dashboard = res.data.data;
  } catch (e) {
    console.log("Dashboard API lỗi");
  }

  try {
    const res = await adminApi.userStats();
    users = res.data.data;
  } catch (e) {
    console.log("User Stats API lỗi");
  }

  try {
    const res = await adminApi.documentStats();
    docs = res.data.data;
  } catch (e) {
    console.log("Document Stats API lỗi");
  }

  setStats({
    totalUsers: dashboard?.overview?.totalUsers ?? users?.totalUsers ?? 0,
    activeUsers:
      dashboard?.overview?.activeUsers ??
      users?.statusBreakdown?.active ??
      0,
    totalDocuments:
      docs?.totalDocuments ??
      dashboard?.documents?.totalDocuments ??
      0,
    categories: dashboard?.charts?.topCategories?.length ?? 0,
  });

  // Dashboard chạy được
if (dashboard) {
  setRegistrationTrend(
    dashboard.charts.userSignupsByDay.map((item: any) => ({
      month: item.date,
      users: item.count,
    }))
  );

  setUploadTrend(
    dashboard.charts.documentsUploadedByDay.map((item: any) => ({
      month: item.date,
      documents: item.count,
    }))
  );
}

// Dashboard lỗi -> dùng API fallback
if (!dashboard) {
  if (users) {
    setRegistrationTrend(
      users.trend.map((item: any) => ({
        month: item.date,
        users: item.newUsers,
      }))
    );
  }

  if (docs) {
    setUploadTrend(
      docs.trend.map((item: any) => ({
        month: item.date,
        documents: item.uploaded,
      }))
    );
  }
}

  if (users) {
    setRoleDistribution(
      Object.entries(users.roleBreakdown).map(([name, value]) => ({
        name,
        value,
      }))
    );

    setStatusDistribution(
      Object.entries(users.statusBreakdown).map(([name, value]) => ({
        name,
        value,
      }))
    );
  }
};

  const colors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b'];
  const pieColors = ['#3b82f6', '#10b981', '#ef4444'];

  if (!stats) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
        <p className="text-slate-600 dark:text-slate-400 mt-1">
          Welcome back! Here&apos;s what&apos;s happening in your system.
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <SummaryCard
          title="Total Users"
          value={stats.totalUsers}
          icon={Users}
          color="blue"
          trend={{ value: 12, isPositive: true }}
        />
        <SummaryCard
          title="Active Users"
          value={stats.activeUsers}
          icon={Users}
          color="green"
          trend={{ value: 5, isPositive: true }}
        />
        <SummaryCard
          title="Total Documents"
          value={stats.totalDocuments}
          icon={FileText}
          color="purple"
          trend={{ value: 8, isPositive: true }}
        />
        <SummaryCard
          title="Categories"
          value={stats.categories}
          icon={FolderOpen}
          color="orange"
        />
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Registration Trend */}
        <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Registration Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={registrationTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Line
                type="monotone"
                dataKey="users"
                stroke="#3b82f6"
                strokeWidth={2}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Upload Trend */}
        <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            Document Upload Trend
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={uploadTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1e293b',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Bar dataKey="documents" fill="#10b981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Role Distribution */}
        <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            User Roles Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={roleDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {roleDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white dark:bg-slate-900 rounded-lg p-6 border border-slate-200 dark:border-slate-700">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
            User Status Distribution
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusDistribution}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {statusDistribution.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={pieColors[index % pieColors.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
