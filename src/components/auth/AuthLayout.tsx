
import React, { useState } from 'react';
import { Crown, UserIcon, TruckIcon, HomeIcon, ShieldIcon } from 'lucide-react';
import LoginForm from './LoginForm';
import RegisterForm from './RegisterForm';

const AuthLayout: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [selectedRole, setSelectedRole] = useState<'customer' | 'rider' | 'provider' | 'admin'>('customer');

  const roles = [
    {
      id: 'customer' as const,
      name: 'Customer',
      icon: <UserIcon className="h-6 w-6" />,
      description: 'Order laundry services',
      color: 'bg-blue-500'
    },
    {
      id: 'rider' as const,
      name: 'Rider',
      icon: <TruckIcon className="h-6 w-6" />,
      description: 'Pickup & delivery',
      color: 'bg-green-500'
    },
    {
      id: 'provider' as const,
      name: 'Provider',
      icon: <HomeIcon className="h-6 w-6" />,
      description: 'Laundry services',
      color: 'bg-purple-500'
    },
    {
      id: 'admin' as const,
      name: 'Admin',
      icon: <ShieldIcon className="h-6 w-6" />,
      description: 'Platform management',
      color: 'bg-red-500'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-blue-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        {/* Logo */}
        <div className="flex items-center justify-center mb-8">
          <div className="bg-emerald-500 p-3 rounded-xl">
            <Crown className="h-8 w-8 text-white" />
          </div>
          <span className="ml-3 text-2xl font-bold text-gray-800">CleanKenya</span>
        </div>

        {/* Role Selection for Registration */}
        {!isLogin && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Select Your Role</h3>
            <div className="grid grid-cols-2 gap-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={`p-4 rounded-xl border-2 transition-all ${
                    selectedRole === role.id
                      ? 'border-emerald-500 bg-emerald-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className={`${role.color} p-2 rounded-lg inline-flex mb-2`}>
                    {React.cloneElement(role.icon, { className: 'h-4 w-4 text-white' })}
                  </div>
                  <div className="text-sm font-medium text-gray-800">{role.name}</div>
                  <div className="text-xs text-gray-600">{role.description}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Auth Forms */}
        {isLogin ? (
          <LoginForm selectedRole={selectedRole} onRoleChange={setSelectedRole} />
        ) : (
          <RegisterForm selectedRole={selectedRole} />
        )}

        {/* Toggle Auth Mode */}
        <div className="mt-6 text-center">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            {isLogin ? "Don't have an account? Register" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
