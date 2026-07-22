'use client';

import Link from 'next/link';
import { useAuth } from '../context/AuthContext';

export default function UnauthorizedPage() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 max-w-md w-full text-center">
        <div className="text-6xl font-bold text-red-600 mb-4">403</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-6">
          You do not have permission to access this page.
        </p>

        {user && (
          <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
            <p className="text-sm text-gray-600 mb-2">
              <strong>Logged in as:</strong> {user.name}
            </p>
            <p className="text-sm text-gray-600">
              <strong>Role:</strong> <span className="text-blue-600">{user.role}</span>
            </p>
          </div>
        )}

        <p className="text-sm text-gray-600 mb-6">
          Your current role doesn&apos;t have access to the resource you&apos;re trying to view.
          <br />
          <br />
          Only Admins have full access to all resources. Managers can access Manager and Employee resources. Employees can only access Employee resources.
        </p>

        <div className="space-y-3">
          <Link
            href={
              user?.role === 'Admin' ? '/admin' : user?.role === 'Manager' ? '/manager' : '/employee'
            }
            className="block bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Go to Your Dashboard
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-gray-600 hover:bg-gray-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Logout
          </button>
        </div>

        {/* RBAC Table */}
        <div className="mt-8 pt-8 border-t border-gray-200">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Access Control Matrix</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-2 py-2 text-left">Role</th>
                  <th className="px-2 py-2 text-left">Admin</th>
                  <th className="px-2 py-2 text-left">Manager</th>
                  <th className="px-2 py-2 text-left">Employee</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t">
                  <td className="px-2 py-2 text-left font-semibold">Admin</td>
                  <td className="px-2 py-2">✓</td>
                  <td className="px-2 py-2">✓</td>
                  <td className="px-2 py-2">✓</td>
                </tr>
                <tr className="border-t">
                  <td className="px-2 py-2 text-left font-semibold">Manager</td>
                  <td className="px-2 py-2">✗</td>
                  <td className="px-2 py-2">✓</td>
                  <td className="px-2 py-2">✓</td>
                </tr>
                <tr className="border-t">
                  <td className="px-2 py-2 text-left font-semibold">Employee</td>
                  <td className="px-2 py-2">✗</td>
                  <td className="px-2 py-2">✗</td>
                  <td className="px-2 py-2">✓</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
