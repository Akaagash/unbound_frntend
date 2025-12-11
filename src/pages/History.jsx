import React, { useState, useEffect } from 'react';
import { commandsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Table from '../components/Table';
import Input from '../components/Input';

const History = () => {
  const [commands, setCommands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await commandsAPI.getHistory(100, 0);
      // API returns response.data.data array
      setCommands(response.data.data || []);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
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

  const filteredCommands = commands.filter(cmd => {
    const matchesSearch = cmd.command_text.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || cmd.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const columns = [
    {
      header: 'Command',
      accessor: 'command_text',
      render: (row) => (
        <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">{row.command_text}</span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (row) => getStatusBadge(row.status)
    },
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      render: (row) => new Date(row.timestamp).toLocaleString()
    },
    
    {
      header: 'Output',
      accessor: 'output',
      render: (row) => (
        <div className="max-w-md">
          <pre className="text-xs bg-gray-50 p-2 rounded overflow-x-auto max-h-24">
            {row.output || '-'}
          </pre>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Command History</h1>
          <p className="text-gray-600 mt-2">View all your submitted commands and their results</p>
        </div>

        <Card>
          {/* Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search commands..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="sm:w-48">
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="accepted">Accepted</option>
                <option value="executed">Executed</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>

          {/* Commands Table */}
          <Table 
            columns={columns} 
            data={filteredCommands} 
            loading={loading}
            emptyMessage="No commands found"
          />
        </Card>
      </div>
    </div>
  );
};

export default History;

