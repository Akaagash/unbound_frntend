import React, { useState, useEffect } from 'react';
import { logsAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Table from '../components/Table';
import Input from '../components/Input';

const AdminLogs = () => {
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('all');

  useEffect(() => {
    fetchLogs();
  }, []);

  const fetchLogs = async () => {
    try {
      setLoading(true);
      const response = await logsAPI.getAll(1, 200);
      setLogs(response.data.logs || []);
    } catch (error) {
      console.error('Failed to fetch logs:', error);
    } finally {
      setLoading(false);
    }
  };

  const getLogTypeBadge = (type) => {
    const styles = {
      info: { bg: 'var(--info)', text: 'white' },
      warning: { bg: 'var(--warning)', text: 'white' },
      error: { bg: 'var(--error)', text: 'white' },
      success: { bg: 'var(--success)', text: 'white' }
    };

    const style = styles[type] || { bg: 'var(--text-muted)', text: 'white' };
    return (
      <span className="px-3 py-1 rounded-full text-xs font-semibold" style={{ background: style.bg, color: style.text }}>
        {type?.charAt(0).toUpperCase() + type?.slice(1)}
      </span>
    );
  };

  const filteredLogs = logs.filter(log => {
    const matchesSearch = 
      log.action?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.username?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      log.details?.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = filterType === 'all' || log.type === filterType;
    return matchesSearch && matchesType;
  });

  const columns = [
    {
      header: 'ID',
      accessor: 'id',
      render: (row) => (
        <span className="font-mono text-sm" style={{ color: 'var(--text-primary)' }}>
          #{row.id}
        </span>
      )
    },
    {
      header: 'Timestamp',
      accessor: 'timestamp',
      render: (row) => (
        <span className="text-sm" style={{ color: 'var(--text-secondary)' }}>
          {new Date(row.timestamp).toLocaleString()}
        </span>
      )
    },
    {
      header: 'User',
      accessor: 'username',
      render: (row) => (
        <div>
          <div className="font-semibold text-sm" style={{ color: 'var(--text-primary)' }}>
            {row.username || 'System'}
          </div>
          {row.user_id && (
            <div className="text-xs" style={{ color: 'var(--text-muted)' }}>
              ID: {row.user_id}
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Action',
      accessor: 'action',
      render: (row) => (
        <span className="font-medium text-sm" style={{ color: 'var(--text-primary)' }}>{row.action}</span>
      )
    },
    {
      header: 'Type',
      accessor: 'type',
      render: (row) => getLogTypeBadge(row.type)
    },
    {
      header: 'Details',
      accessor: 'details',
      render: (row) => (
        <span className="text-sm truncate block max-w-md" style={{ color: 'var(--text-secondary)' }}>
          {row.details || '-'}
        </span>
      )
    }
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2" style={{ color: 'var(--text-primary)' }}>Audit Logs</h1>
          <p className="text-lg" style={{ color: 'var(--text-secondary)' }}>Monitor all system activity and user actions</p>
        </div>

        <Card>
          {/* Filters */}
          <div className="mb-6 flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <Input
                type="text"
                placeholder="Search by user, action, or details..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="sm:w-48">
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border font-medium"
                style={{ 
                  background: 'var(--bg-card)', 
                  borderColor: 'var(--border-color)',
                  color: 'var(--text-primary)'
                }}
              >
                <option value="all">All Types</option>
                <option value="info">Info</option>
                <option value="warning">Warning</option>
                <option value="error">Error</option>
                <option value="success">Success</option>
              </select>
            </div>
          </div>

          {/* Log Stats */}
          <div className="mb-6 grid grid-cols-2 md:grid-cols-5 gap-4 p-4 rounded-lg" style={{ background: 'var(--bg-secondary)' }}>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{logs.length}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Total Logs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--info)' }}>{logs.filter(l => l.type === 'info').length}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Info</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--success)' }}>{logs.filter(l => l.type === 'success').length}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Success</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--warning)' }}>{logs.filter(l => l.type === 'warning').length}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Warning</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: 'var(--error)' }}>{logs.filter(l => l.type === 'error').length}</div>
              <div className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Error</div>
            </div>
          </div>

          {/* Logs Table */}
          <Table 
            columns={columns} 
            data={filteredLogs} 
            loading={loading}
            emptyMessage="No logs found"
          />
        </Card>
      </div>
    </div>
  );
};

export default AdminLogs;
