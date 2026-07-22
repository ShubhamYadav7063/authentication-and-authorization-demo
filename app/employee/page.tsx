'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';
import { ProtectedRoute } from '../components/ProtectedRoute';

interface DashboardData {
  message: string;
  user: {
    id: number;
    name: string;
    role: string;
    email: string;
  };
  data: string;
}

export default function EmployeePage() {
  const { user, token, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();

  useEffect(() => {
    if (token) {
      fetchDashboardData();
    }
  }, [token]);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/employee', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (!response.ok) {
        const error = await response.json();
        setError(error.error || 'Failed to fetch dashboard data');
        return;
      }

      const data = await response.json();
      setDashboardData(data);
    } catch (err: any) {
      setError(err.message || 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    router.push('/login');
  };

  return (
    <ProtectedRoute allowedRoles={['Admin', 'Manager', 'Employee']}>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        {/* Header */}
        <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold text-gray-800">Employee Dashboard</h1>
              <p className="text-gray-600 text-sm mt-1">Basic access level</p>
            </div>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-6 rounded-lg transition"
            >
              Logout
            </button>
          </div>
        </header>

        {/* Main Content */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          {/* Welcome Card */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Welcome, {user?.name}!</h2>
            <div className="grid grid-cols-2 gap-4 text-gray-700">
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="font-semibold">{user?.email}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Role</p>
                <p className="font-semibold text-blue-600">{user?.role}</p>
              </div>
            </div>
          </div>

          {/* Access Control Demonstration */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Role-Based Access Control (RBAC)</h3>
            <p className="text-gray-600 mb-6">
              As an Employee, you can only access the Employee dashboard. Try accessing other dashboards to see authorization in action.
            </p>

            <div className="grid grid-cols-3 gap-4">
              <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-4 opacity-50">
                <p className="text-sm text-gray-600">Admin Dashboard</p>
                <p className="text-xl font-bold text-gray-400">✗ Forbidden</p>
              </div>
              <div className="bg-green-50 border-2 border-green-200 rounded-lg p-4 opacity-50">
                <p className="text-sm text-gray-600">Manager Dashboard</p>
                <p className="text-xl font-bold text-gray-400">✗ Forbidden</p>
              </div>
              <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-4">
                <p className="text-sm text-gray-600">Employee Dashboard</p>
                <p className="text-xl font-bold text-blue-600">✓ Accessible</p>
              </div>
            </div>
          </div>

          {/* API Response */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Protected API Response</h3>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}
            {loading ? (
              <div className="text-center py-8">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                <p className="mt-2 text-gray-600">Loading protected data...</p>
              </div>
            ) : dashboardData ? (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <pre className="text-sm text-gray-700 overflow-x-auto">
                  {JSON.stringify(dashboardData, null, 2)}
                </pre>
              </div>
            ) : (
              <button
                onClick={fetchDashboardData}
                className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition"
              >
                Fetch Protected Data
              </button>
            )}
          </div>

          {/* Navigation */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Try Other Dashboards</h3>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="/admin"
                className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition text-center opacity-50 cursor-not-allowed"
                onClick={(e) => {
                  e.preventDefault();
                  alert('You do not have permission to access the Admin Dashboard');
                }}
              >
                Admin Dashboard (Forbidden)
              </a>
              <a
                href="/manager"
                className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-lg transition text-center opacity-50 cursor-not-allowed"
                onClick={(e) => {
                  e.preventDefault();
                  alert('You do not have permission to access the Manager Dashboard');
                }}
              >
                Manager Dashboard (Forbidden)
              </a>
            </div>
          </div>
        </main>
      </div>
    </ProtectedRoute>
  );
}
