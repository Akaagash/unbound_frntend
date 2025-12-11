import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { commandsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import Table from '../components/Table';
import Alert from '../components/Alert';

const Commands = () => {
  const { user } = useAuth();
  const [command, setCommand] = useState('');
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [recentCommands, setRecentCommands] = useState([]);
  const [alert, setAlert] = useState(null);

  useEffect(() => {
    fetchRecentCommands();
    // Poll for updates every 5 seconds
    const interval = setInterval(fetchRecentCommands, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchRecentCommands = async () => {
    try {
      setLoading(true);
      const response = await commandsAPI.getHistory(10, 0);
      setRecentCommands(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch commands:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!command.trim()) {
      setAlert({ type: 'error', message: 'Please enter a command' });
      return;
    }

    if (user?.credits <= 0) {
      setAlert({ type: 'error', message: 'Insufficient credits. Please contact administrator.' });
      return;
    }

    try {
      setSubmitting(true);
      await commandsAPI.submit(command);
      setAlert({ type: 'success', message: 'Command submitted successfully!' });
      setCommand('');
      fetchRecentCommands();
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to submit command' 
      });
    } finally {
      setSubmitting(false);
    }
  };

  const getStatusBadge = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-800',
      accepted: 'bg-blue-100 text-blue-800',
      executed: 'bg-green-100 text-green-800',
      rejected: 'bg-red-100 text-red-800'
    };

    return (
      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${styles[status] || 'bg-gray-100 text-gray-800'}`}>
        {status?.charAt(0).toUpperCase() + status?.slice(1)}
      </span>
    );
  };

  const columns = [
    {
      header: 'Command',
      accessor: 'command',
      render: (row) => (
        <span className="font-mono text-sm">{row.command}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => getStatusBadge(row.status)
    },
    {
      header: 'Submitted',
      accessor: 'createdAt',
      render: (row) => new Date(row.createdAt).toLocaleString()
    },
    {
      header: 'Result',
      accessor: 'result',
      render: (row) => (
        <span className="text-sm text-gray-600 truncate block max-w-xs">
          {row.result || '-'}
        </span>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Submit Command</h1>
          <p className="text-gray-600 mt-2">Execute commands securely with credit-based system</p>
        </div>

        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        {/* Credits Warning */}
        {user?.credits <= 5 && (
          <Alert 
            type="warning" 
            message={`Low credits: You have ${user.credits} credits remaining`}
          />
        )}

        {/* Submit Command Form */}
        <Card title="Execute Command" className="mb-8">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Command <span className="text-gray-500">(Credits: {user?.credits || 0})</span>
              </label>
              <textarea
                value={command}
                onChange={(e) => setCommand(e.target.value)}
                placeholder="Example commands:\nls -la\ngit status\ncat README.md\necho 'Hello World'"
                rows="4"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent font-mono text-sm"
                disabled={submitting}
              />
            </div>
            
            <Button
              type="submit"
              variant="primary"
              loading={submitting}
              disabled={submitting || user?.credits <= 0}
            >
              Submit Command
            </Button>
          </form>
        </Card>

        {/* Recent Commands Table */}
        <Card title="Recent Commands">
          <Table 
            columns={columns} 
            data={recentCommands} 
            loading={loading}
            emptyMessage="No commands submitted yet"
          />
        </Card>
      </div>
    </div>
  );
};

export default Commands;

