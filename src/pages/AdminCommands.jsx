import React, { useState, useEffect } from 'react';
import { commandsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import Alert from '../components/Alert';

function AdminCommands() {
  const [commands, setCommands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [alert, setAlert] = useState(null);
  const [filter, setFilter] = useState('all');

  const fetchCommands = async () => {
    try {
      setLoading(true);
      setAlert(null);
      const statusFilter = filter === 'all' ? null : filter;
      const response = await commandsAPI.getAllCommands(100, 0, statusFilter);
      setCommands(response.data.data || []);
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.error || 'Failed to fetch commands' });
      console.error('Fetch error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCommands();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleApprove = async (commandId) => {
    if (!window.confirm('Are you sure you want to approve and execute this command? This will deduct 1 credit from the user.')) {
      return;
    }

    try {
      await commandsAPI.approveCommand(commandId);
      setAlert({ type: 'success', message: 'Command approved and executed successfully' });
      fetchCommands();
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.error || 'Failed to approve command' });
    }
  };

  const handleReject = async (commandId) => {
    const reason = prompt('Enter rejection reason (optional):');
    if (reason === null) return;

    try {
      await commandsAPI.rejectCommand(commandId, reason || 'Rejected by admin');
      setAlert({ type: 'success', message: 'Command rejected successfully' });
      fetchCommands();
    } catch (err) {
      setAlert({ type: 'error', message: err.response?.data?.error || 'Failed to reject command' });
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: { bg: 'var(--warning)', text: 'white' },
      executed: { bg: 'var(--success)', text: 'white' },
      rejected: { bg: 'var(--error)', text: 'white' },
      accepted: { bg: 'var(--info)', text: 'white' }
    };
    const style = styles[status] || { bg: 'var(--text-muted)', text: 'white' };
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: style.bg, color: style.text }}>
        {status?.toUpperCase()}
      </span>
    );
  };

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleString();
  };

  const filteredCommands = filter === 'all' ? commands : commands.filter(cmd => cmd.status === filter);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Command Approvals</h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>
            Review and manage all user commands
          </p>
        </div>

        {alert && <Alert type={alert.type} message={alert.message} onClose={() => setAlert(null)} />}

        <Card className="mb-6">
          <div className="flex flex-wrap gap-3 mb-4">
            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'all' ? 'text-white' : ''}`}
              style={filter === 'all' ? { background: 'var(--accent-primary)' } : { background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              onClick={() => setFilter('all')}
            >
              All ({commands.length})
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'pending' ? 'text-white' : ''}`}
              style={filter === 'pending' ? { background: 'var(--accent-primary)' } : { background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              onClick={() => setFilter('pending')}
            >
              Pending ({commands.filter(c => c.status === 'pending').length})
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'executed' ? 'text-white' : ''}`}
              style={filter === 'executed' ? { background: 'var(--accent-primary)' } : { background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              onClick={() => setFilter('executed')}
            >
              Executed ({commands.filter(c => c.status === 'executed').length})
            </button>
            <button
              className={`px-4 py-2 rounded-lg font-medium transition-all ${filter === 'rejected' ? 'text-white' : ''}`}
              style={filter === 'rejected' ? { background: 'var(--accent-primary)' } : { background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              onClick={() => setFilter('rejected')}
            >
              Rejected ({commands.filter(c => c.status === 'rejected').length})
            </button>
            <button
              className="ml-auto px-4 py-2 rounded-lg font-medium transition-all"
              style={{ background: 'var(--bg-secondary)', color: 'var(--text-secondary)' }}
              onClick={fetchCommands}
            >
              Refresh
            </button>
          </div>
        </Card>

        <Card>
          {loading ? (
            <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>Loading commands...</div>
          ) : filteredCommands.length === 0 ? (
            <div className="text-center py-12" style={{ color: 'var(--text-secondary)' }}>No commands found</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)' }}>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>ID</th>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>User</th>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>Command</th>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>Status</th>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>Time</th>
                    <th className="text-left py-3 px-4 font-bold text-sm" style={{ color: 'var(--text-secondary)' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCommands.map((cmd) => (
                    <tr key={cmd.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td className="py-4 px-4 font-mono text-sm" style={{ color: 'var(--text-primary)' }}>#{cmd.id}</td>
                      <td className="py-4 px-4">
                        <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>{cmd.user_name}</div>
                        <div className="text-xs" style={{ color: 'var(--text-muted)' }}>ID: {cmd.user_id}</div>
                      </td>
                      <td className="py-4 px-4">
                        <code className="px-3 py-1 rounded text-sm font-mono" style={{ background: 'var(--bg-secondary)', color: 'var(--text-primary)' }}>
                          {cmd.command_text}
                        </code>
                      </td>
                      <td className="py-4 px-4">{getStatusBadge(cmd.status)}</td>
                      <td className="py-4 px-4 text-sm" style={{ color: 'var(--text-secondary)' }}>{formatDate(cmd.timestamp)}</td>
                      <td className="py-4 px-4">
                        <div className="flex gap-2">
                          {cmd.status === 'pending' && (
                            <>
                              <Button
                                variant="success"
                                onClick={() => handleApprove(cmd.id)}
                                className="text-xs py-2 px-3"
                              >
                                Approve
                              </Button>
                              <Button
                                variant="danger"
                                onClick={() => handleReject(cmd.id)}
                                className="text-xs py-2 px-3"
                              >
                                Reject
                              </Button>
                            </>
                          )}
                          {cmd.status !== 'pending' && (
                            <span className="text-xs" style={{ color: 'var(--text-muted)' }}>No actions</span>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default AdminCommands;
