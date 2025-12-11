import React, { useState, useEffect } from 'react';
import { rulesAPI } from '../services/api';
import Navbar from '../components/Navbar';
import Card from '../components/Card';
import Button from '../components/Button';
import Modal from '../components/Modal';
import Table from '../components/Table';
import Input from '../components/Input';
import Alert from '../components/Alert';

const AdminRules = () => {
  const [rules, setRules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [alert, setAlert] = useState(null);
  const [newRule, setNewRule] = useState({ pattern: '', description: '' });
  const [validationError, setValidationError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchRules();
  }, []);

  const fetchRules = async () => {
    try {
      setLoading(true);
      const response = await rulesAPI.getAll();
      setRules(response.data || []);
    } catch (error) {
      console.error('Failed to fetch rules:', error);
      setAlert({ type: 'error', message: 'Failed to load rules' });
    } finally {
      setLoading(false);
    }
  };

  const validatePattern = async (pattern) => {
    if (!pattern.trim()) {
      setValidationError('Pattern is required');
      return false;
    }

    try {
      // Test if it's a valid regex
      new RegExp(pattern);
      
      // Optionally validate with backend
      await rulesAPI.validate(pattern);
      setValidationError('');
      return true;
    } catch (error) {
      setValidationError(error.response?.data?.message || 'Invalid regex pattern');
      return false;
    }
  };

  const handleAddRule = async () => {
    if (!await validatePattern(newRule.pattern)) {
      return;
    }

    if (!newRule.description.trim()) {
      setValidationError('Description is required');
      return;
    }

    try {
      setSubmitting(true);
      await rulesAPI.create(newRule.pattern, newRule.description);
      setAlert({ type: 'success', message: 'Rule added successfully' });
      setShowModal(false);
      setNewRule({ pattern: '', description: '' });
      setValidationError('');
      fetchRules();
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to add rule' 
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteRule = async (ruleId) => {
    if (!window.confirm('Are you sure you want to delete this rule?')) {
      return;
    }

    try {
      await rulesAPI.delete(ruleId);
      setAlert({ type: 'success', message: 'Rule deleted successfully' });
      fetchRules();
    } catch (error) {
      setAlert({ 
        type: 'error', 
        message: error.response?.data?.message || 'Failed to delete rule' 
      });
    }
  };

  const columns = [
    {
      header: 'Pattern',
      accessor: 'pattern',
      render: (row) => (
        <span className="font-mono text-sm bg-gray-100 px-2 py-1 rounded">
          {row.pattern}
        </span>
      )
    },
    {
      header: 'Description',
      accessor: 'description'
    },
    {
      header: 'Created',
      accessor: 'createdAt',
      render: (row) => new Date(row.createdAt).toLocaleDateString()
    },
    {
      header: 'Actions',
      accessor: 'id',
      render: (row) => (
        <Button
          variant="danger"
          onClick={() => handleDeleteRule(row.id)}
          className="text-sm"
        >
          Delete
        </Button>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Rule Management</h1>
          <p className="text-gray-600 mt-2">Manage regex validation rules for command filtering</p>
        </div>

        {alert && (
          <Alert 
            type={alert.type} 
            message={alert.message} 
            onClose={() => setAlert(null)} 
          />
        )}

        <Card 
          title="Validation Rules"
          headerAction={
            <Button variant="primary" onClick={() => setShowModal(true)}>
              Add New Rule
            </Button>
          }
        >
          <Table 
            columns={columns} 
            data={rules} 
            loading={loading}
            emptyMessage="No rules configured"
          />
        </Card>
      </div>

      {/* Add Rule Modal */}
      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setNewRule({ pattern: '', description: '' });
          setValidationError('');
        }}
        title="Add New Validation Rule"
      >
        <div className="space-y-4">
          <Input
            label="Regex Pattern"
            type="text"
            value={newRule.pattern}
            onChange={(e) => setNewRule({ ...newRule, pattern: e.target.value })}
            placeholder="^[a-zA-Z0-9]+$"
            error={validationError}
            required
          />
          
          <Input
            label="Description"
            type="text"
            value={newRule.description}
            onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
            placeholder="Describe what this rule validates"
            required
          />

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <p className="text-sm text-blue-800 mb-2">
              <strong>Example Patterns:</strong>
            </p>
            <ul className="text-xs text-blue-700 space-y-1 font-mono">
              <li>• <code>{':(){ :|:& };:'}</code> - Block fork bomb</li>
              <li>• <code>{'rm\\s+-rf\\s+/'}</code> - Block dangerous rm command</li>
              <li>• <code>{'git\\s+(status|log|diff)'}</code> - Allow git commands</li>
              <li>• <code>{'^(ls|cat|pwd|echo)'}</code> - Allow basic commands</li>
            </ul>
          </div>

          <div className="flex gap-3 justify-end">
            <Button
              variant="secondary"
              onClick={() => {
                setShowModal(false);
                setNewRule({ pattern: '', description: '' });
                setValidationError('');
              }}
            >
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleAddRule}
              loading={submitting}
              disabled={submitting}
            >
              Add Rule
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default AdminRules;
