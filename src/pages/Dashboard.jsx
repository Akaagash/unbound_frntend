import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { commandsAPI } from '../services/api';
import Card from '../components/Card';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const Dashboard = () => {
  const { user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    totalCommands: 0,
    pendingCommands: 0,
    completedCommands: 0,
    failedCommands: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await commandsAPI.getHistory(1, 100);
      const commands = response.data.commands || [];
      
      setStats({
        totalCommands: commands.length,
        pendingCommands: commands.filter(c => c.status === 'pending' || c.status === 'accepted').length,
        completedCommands: commands.filter(c => c.status === 'executed').length,
        failedCommands: commands.filter(c => c.status === 'rejected').length
      });
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Hero Section */}
        <div className="mb-10 animate-fade-in">
          <h1 className="text-5xl font-extrabold mb-3" style={{ color: 'var(--text-primary)' }}>Welcome, {user?.name}!</h1>
          <p className="text-xl" style={{ color: 'var(--text-secondary)' }}>
            Manage and monitor your commands from your control center
          </p>
        </div>

        {/* Credits Card */}
        <Card className="mb-10 relative overflow-hidden" gradient={true}>
          <div className="relative z-10">
            <div className="flex items-center justify-between flex-wrap gap-6">
              <div>
                <h2 className="text-3xl font-bold text-white mb-2">Available Credits</h2>
                <p className="text-white/90">Each command execution costs 1 credit</p>
              </div>
              <div className="flex items-center space-x-4">
                <div className={`text-7xl font-black ${user?.credits === 0 ? 'text-red-300' : user?.credits <= 5 ? 'text-yellow-300' : 'text-white'}`}>
                  {user?.credits || 0}
                </div>
              </div>
            </div>
            {user?.credits === 0 && (
              <div className="mt-6 p-4 rounded-xl" style={{ background: 'rgba(239, 68, 68, 0.2)', border: '2px solid rgba(239, 68, 68, 0.5)' }}>
                <p className="text-white font-semibold">
                  No credits remaining. Contact your administrator to add more credits.
                </p>
              </div>
            )}
          </div>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          <Card hover={true}>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>
                Total Commands
              </p>
              <p className="text-5xl font-black mb-2" style={{ color: 'var(--accent-primary)' }}>
                {loading ? '...' : stats.totalCommands}
              </p>
              <div className="mt-4 h-2 rounded-full" style={{ background: 'var(--accent-primary)' }}></div>
            </div>
          </Card>
          
          <Card hover={true}>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>
                Pending/Accepted
              </p>
              <p className="text-5xl font-black mb-2" style={{ color: 'var(--warning)' }}>
                {loading ? '...' : stats.pendingCommands}
              </p>
              <div className="mt-4 h-2 rounded-full" style={{ background: 'var(--warning)' }}></div>
            </div>
          </Card>
          
          <Card hover={true}>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>
                Executed
              </p>
              <p className="text-5xl font-black mb-2" style={{ color: 'var(--success)' }}>
                {loading ? '...' : stats.completedCommands}
              </p>
              <div className="mt-4 h-2 rounded-full" style={{ background: 'var(--success)' }}></div>
            </div>
          </Card>
          
          <Card hover={true}>
            <div className="text-center py-4">
              <p className="text-sm font-bold uppercase tracking-wide mb-3" style={{ color: 'var(--text-secondary)' }}>
                Rejected
              </p>
              <p className="text-5xl font-black mb-2" style={{ color: 'var(--error)' }}>
                {loading ? '...' : stats.failedCommands}
              </p>
              <div className="mt-4 h-2 rounded-full" style={{ background: 'var(--error)' }}></div>
            </div>
          </Card>
        </div>

        {/* Admin Panel */}
        {isAdmin && (
          <Card title="Admin Panel" className="mb-10" gradient={true}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <Button
                variant="primary"
                onClick={() => navigate('/admin/users')}
                className="w-full py-4"
              >
                Manage Users
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate('/admin/commands')}
                className="w-full py-4"
              >
                Approve Commands
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate('/admin/rules')}
                className="w-full py-4"
              >
                Manage Rules
              </Button>
              <Button
                variant="primary"
                onClick={() => navigate('/admin/logs')}
                className="w-full py-4"
              >
                View Logs
              </Button>
            </div>
          </Card>
        )}

        {/* Quick Actions */}
        <Card title="Quick Actions" hover={false}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <Button
              variant="primary"
              onClick={() => navigate('/commands')}
              className="w-full py-5 text-lg"
            >
              Submit New Command
            </Button>
            <Button
              variant="secondary"
              onClick={() => navigate('/history')}
              className="w-full py-5 text-lg"
            >
              View Command History
            </Button>
          </div>
          
          {/* Additional Quick Stats */}
          <div className="flex justify-around mt-8 pt-6" style={{ borderTop: '1px solid var(--border-color)' }}>
            <div className="text-center px-4">
              <div className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Fast Execution</div>
            </div>
            <div className="text-center px-4">
              <div className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Secure & Safe</div>
            </div>
            <div className="text-center px-4">
              <div className="text-sm font-semibold" style={{ color: 'var(--text-secondary)' }}>Real-time Stats</div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;

