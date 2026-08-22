import React, { useState } from 'react';
import { Navbar, Footer, Button } from '../components';
import { useAuth } from '../context/AuthContext';
import { userService } from '../services';

const Account: React.FC = () => {
  const { user, logout } = useAuth();
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });

  const handleUpdate = async () => {
    try {
      await userService.updateProfile(formData);
      setEditing(false);
      alert('Profile updated successfully');
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Failed to update profile');
    }
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <div className="max-w-3xl mx-auto px-4 py-12">
        <h1 className="text-3xl font-serif font-bold text-charcoal-900 mb-8">My Account</h1>

        <div className="bg-white p-6 rounded-lg border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-semibold">Profile Information</h2>
            {!editing && (
              <Button variant="outline" onClick={() => setEditing(true)}>
                Edit
              </Button>
            )}
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                value={user?.email || ''}
                disabled
                className="w-full p-2 border border-gray-200 rounded-md bg-gray-50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              {editing ? (
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full p-2 border border-gray-200 rounded-md"
                />
              ) : (
                <input
                  type="text"
                  value={user?.name || ''}
                  disabled
                  className="w-full p-2 border border-gray-200 rounded-md bg-gray-50"
                />
              )}
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Phone</label>
              {editing ? (
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full p-2 border border-gray-200 rounded-md"
                />
              ) : (
                <input
                  type="tel"
                  value={user?.phone || ''}
                  disabled
                  className="w-full p-2 border border-gray-200 rounded-md bg-gray-50"
                />
              )}
            </div>

            {editing && (
              <div className="flex space-x-4 pt-4">
                <Button onClick={handleUpdate}>Save Changes</Button>
                <Button variant="outline" onClick={() => setEditing(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 bg-white p-6 rounded-lg border border-gray-100">
          <h2 className="text-xl font-semibold mb-4">Account Actions</h2>
          <Button variant="outline" onClick={logout} className="text-red-600 border-red-200 hover:bg-red-50">
            Logout
          </Button>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Account;
