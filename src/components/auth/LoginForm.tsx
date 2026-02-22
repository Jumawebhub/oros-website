
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../ui/button';
import { UserIcon, TruckIcon, HomeIcon, ShieldIcon } from 'lucide-react';

interface LoginFormProps {
  selectedRole: 'customer' | 'rider' | 'provider' | 'admin';
  onRoleChange: (role: 'customer' | 'rider' | 'provider' | 'admin') => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ selectedRole, onRoleChange }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, loading } = useAuth();

  const roles = [
    {
      id: 'customer' as const,
      name: 'Customer',
      icon: <UserIcon className="h-4 w-4 text-white" />,
      color: 'bg-blue-500'
    },
    {
      id: 'rider' as const,
      name: 'Rider',
      icon: <TruckIcon className="h-4 w-4 text-white" />,
      color: 'bg-green-500'
    },
    {
      id: 'provider' as const,
      name: 'Provider',
      icon: <HomeIcon className="h-4 w-4 text-white" />,
      color: 'bg-purple-500'
    },
    {
      id: 'admin' as const,
      name: 'Admin',
      icon: <ShieldIcon className="h-4 w-4 text-white" />,
      color: 'bg-red-500'
    }
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await login(email, password, selectedRole);
    } catch (err) {
      setError('Invalid email or password');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">Welcome Back</h2>
      
      {/* Role Selection */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-700 mb-3">Login as:</h3>
        <div className="grid grid-cols-2 gap-2">
          {roles.map((role) => (
            <button
              key={role.id}
              type="button"
              onClick={() => onRoleChange(role.id)}
              className={`p-3 rounded-lg border-2 transition-all ${
                selectedRole === role.id
                  ? 'border-emerald-500 bg-emerald-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className={`${role.color} p-1.5 rounded-md inline-flex mb-1`}>
                {role.icon}
              </div>
              <div className="text-xs font-medium text-gray-800">{role.name}</div>
            </button>
          ))}
        </div>
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          required
        />
      </div>

      <div>
        <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
          Password
        </label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
          required
        />
      </div>

      <Button 
        type="submit" 
        className="w-full bg-emerald-500 hover:bg-emerald-600"
        disabled={loading}
      >
        {loading ? 'Signing In...' : `Sign In as ${roles.find(r => r.id === selectedRole)?.name}`}
      </Button>
    </form>
  );
};

export default LoginForm;
