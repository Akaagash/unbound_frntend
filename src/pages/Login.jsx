import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import Input from '../components/Input';
import Button from '../components/Button';
import Alert from '../components/Alert';

const Login = () => {
  const [apiKey, setApiKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!apiKey.trim()) {
      setError('Please enter your API key');
      return;
    }

    setLoading(true);
    const result = await login(apiKey);
    setLoading(false);

    if (result.success) {
      navigate('/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-12" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-md w-full">
        {/* Theme Toggle */}
        <div className="flex justify-end mb-4">
          <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-all border"
            style={{ background: 'var(--bg-card)', borderColor: 'var(--border-color)', color: 'var(--text-primary)' }}
          >
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
        </div>

        <div className="glass-card rounded-2xl shadow-lg p-8" style={{ background: 'var(--bg-card)' }}>
          <div className="text-center mb-8">
            <div className="w-20 h-20 mx-auto mb-5 rounded-2xl flex items-center justify-center font-black text-3xl tracking-tighter" style={{ background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))', color: '#000', boxShadow: '0 4px 14px rgba(8, 145, 178, 0.3)' }}>
              UG
            </div>
            <h1 className="text-4xl font-black mb-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>Unbounded Gateway</h1>
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
              Secure Command Execution Platform
            </p>
          </div>

          {error && <Alert type="error" message={error} onClose={() => setError('')} />}

          <form onSubmit={handleSubmit} className="space-y-5">
            <Input
              label="API Key"
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter your API key"
              required
            />

            <Button
              type="submit"
              variant="primary"
              className="w-full"
              loading={loading}
              disabled={loading}
            >
              Sign In
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              Contact your administrator to obtain an API key
            </p>
          </div>

          {/* Features */}
          <div className="mt-6 pt-6 flex justify-around border-t" style={{ borderColor: 'var(--border-color)' }}>
            <div className="text-xs font-semibold px-4 py-2 rounded-lg" style={{ color: 'var(--text-secondary)', background: 'var(--bg-secondary)' }}>Fast</div>
            <div className="text-xs font-semibold px-4 py-2 rounded-lg" style={{ color: 'var(--text-secondary)', background: 'var(--bg-secondary)' }}>Secure</div>
            <div className="text-xs font-semibold px-4 py-2 rounded-lg" style={{ color: 'var(--text-secondary)', background: 'var(--bg-secondary)' }}>Monitored</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
