import React, { useState, useEffect } from 'react';
import { usersAPI, commandsAPI, rulesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalCommands: 0,
    totalRules: 0,
    activeUsers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      setLoading(true);
      const [usersRes, commandsRes, rulesRes] = await Promise.all([
        usersAPI.getAll().catch(() => ({ data: [] })),
        commandsAPI.getHistory(1, 1000).catch(() => ({ data: { commands: [] } })),
        rulesAPI.getAll().catch(() => ({ data: [] }))
      ]);

      setStats({
        totalUsers: usersRes.data.length || 0,
        totalCommands: commandsRes.data.commands?.length || 0,
        totalRules: rulesRes.data.length || 0,
        activeUsers: usersRes.data.filter(u => u.credits > 0).length || 0
      });
    } catch (error) {
      console.error('Failed to fetch admin stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="text-gray-600 mt-2">System overview and statistics</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>Total Users</p>
              <p className="text-4xl font-black" style={{ color: 'var(--text-primary)' }}>
                {loading ? '...' : stats.totalUsers}
              </p>
            </div>
          </Card>
          
          <Card>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>Active Users</p>
              <p className="text-4xl font-black" style={{ color: 'var(--success)' }}>
                {loading ? '...' : stats.activeUsers}
              </p>
            </div>
          </Card>
          
          <Card>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>Total Commands</p>
              <p className="text-4xl font-black" style={{ color: 'var(--accent-primary)' }}>
                {loading ? '...' : stats.totalCommands}
              </p>
            </div>
          </Card>
          
          <Card>
            <div className="text-center">
              <div className="text-4xl mb-2">📋</div>
              <p className="text-gray-600 text-sm font-medium">Validation Rules</p>
              <p className="text-3xl font-bold text-purple-600 mt-2">
                {loading ? '...' : stats.totalRules}
              </p>
            </div>
          </Card>
        </div>

        {/* Quick Links */}
        <Card title="Admin Tools">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <a
              href="/admin/users"
              className="p-6 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors border-2 border-primary-200"
            >
              <h3 className="text-lg font-semibold text-primary-900 mb-2">User Management</h3>
              <p className="text-primary-700 text-sm">Create, edit, and manage user accounts and credits</p>
            </a>
            
            <a
              href="/admin/rules"
              className="p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition-colors border-2 border-purple-200"
            >
              <h3 className="text-lg font-semibold text-purple-900 mb-2">Rule Management</h3>
              <p className="text-purple-700 text-sm">Add, remove, and test regex validation rules</p>
            </a>
            
            <a
              href="/admin/logs"
              className="p-6 bg-green-50 rounded-lg hover:bg-green-100 transition-colors border-2 border-green-200"
            >
              <h3 className="text-lg font-semibold text-green-900 mb-2">Audit Logs</h3>
              <p className="text-green-700 text-sm">View system activity and user actions</p>
            </a>
            
            <a
              href="/history"
              className="p-6 bg-yellow-50 rounded-lg hover:bg-yellow-100 transition-colors border-2 border-yellow-200"
            >
              <h3 className="text-lg font-semibold text-yellow-900 mb-2">Command History</h3>
              <p className="text-yellow-700 text-sm">Review all executed commands across users</p>
            </a>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;
