import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from './common/Modal';
import ConfirmDialog from './common/ConfirmDialog';
import TextInput from './common/TextInput';
import SelectInput from './common/SelectInput';
import Loader from './common/Loader';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [userToDelete, setUserToDelete] = useState(null);
  const [userToToggle, setUserToToggle] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [editingUser, setEditingUser] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const [formData, setFormData] = useState({
    email: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    password: '',
    confirm_password: '',
    role: 'forestry'
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/auth/users/', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      setUsers(response.data);
    } catch (error) {
      console.error('Error fetching users:', error);
      setModalMessage('Failed to fetch users');
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email) newErrors.email = 'Email is required';
    if (!formData.first_name) newErrors.first_name = 'First name is required';
    if (!formData.last_name) newErrors.last_name = 'Last name is required';
    
    if (!editingUser) {
      if (!formData.password) newErrors.password = 'Password is required';
      if (formData.password !== formData.confirm_password) {
        newErrors.confirm_password = 'Passwords do not match';
      }
    }
    
    if (formData.role === 'admin') {
      const existingAdmin = users.find(u => u.role === 'admin' && u.is_active && (!editingUser || u.id !== editingUser.id));
      if (existingAdmin) {
        newErrors.role = 'Only 1 admin is allowed. Existing admin will be deactivated.';
      }
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const userData = {
        email: formData.email,
        first_name: formData.first_name,
        middle_name: formData.middle_name,
        last_name: formData.last_name,
        role: formData.role,
        is_active: true
      };

      if (!editingUser) {
        userData.password = formData.password;
      }

      if (editingUser) {
        await axios.put(`http://localhost:8000/api/auth/users/${editingUser.id}/`, userData);
      } else {
        await axios.post('http://localhost:8000/api/auth/users/', userData);
      }

      fetchUsers();
      setModalMessage(editingUser ? 'User updated successfully' : 'User created successfully');
      setShowSuccessModal(true);
      resetForm();
    } catch (error) {
      console.error('Error saving user:', error);
      setModalMessage('Failed to save user. Please try again.');
      setShowErrorModal(true);
    }
  };

  const resetForm = () => {
    setFormData({
      email: '',
      first_name: '',
      middle_name: '',
      last_name: '',
      password: '',
      confirm_password: '',
      role: 'forestry'
    });
    setErrors({});
    setShowModal(false);
    setEditingUser(null);
  };

  const handleEdit = (user) => {
    setFormData({
      email: user.email,
      first_name: user.first_name,
      middle_name: user.middle_name || '',
      last_name: user.last_name,
      password: '',
      confirm_password: '',
      role: user.role
    });
    setEditingUser(user);
    setShowModal(true);
  };

  const handleDeleteClick = (user) => {
    setUserToDelete(user);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!userToDelete) return;

    try {
      await axios.delete(`http://localhost:8000/api/auth/users/${userToDelete.id}/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      setModalMessage('User deleted successfully');
      setShowSuccessModal(true);
      fetchUsers();
    } catch (error) {
      console.error('Error deleting user:', error);
      setModalMessage('Failed to delete user');
      setShowErrorModal(true);
    } finally {
      setShowDeleteConfirm(false);
      setUserToDelete(null);
    }
  };

  const handleStatusToggleClick = (user) => {
    setUserToToggle(user);
    setShowStatusConfirm(true);
  };

  const confirmStatusToggle = async () => {
    if (!userToToggle) return;

    try {
      await axios.patch(`http://localhost:8000/api/auth/users/${userToToggle.id}/`, {
        is_active: !userToToggle.is_active
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      setModalMessage(`User ${userToToggle.is_active ? 'deactivated' : 'activated'} successfully`);
      setShowSuccessModal(true);
      fetchUsers();
    } catch (error) {
      console.error('Error toggling user status:', error);
      setModalMessage('Failed to update user status');
      setShowErrorModal(true);
    } finally {
      setShowStatusConfirm(false);
      setUserToToggle(null);
    }
  };

  const getFullName = (user) => {
    let name = user.first_name;
    if (user.middle_name) name += ` ${user.middle_name.charAt(0)}.`;
    name += ` ${user.last_name}`;
    return name;
  };

  const filteredUsers = users.filter(user => {
    const matchesSearch = user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         getFullName(user).toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRole = roleFilter === 'all' || user.role === roleFilter;
    return matchesSearch && matchesRole;
  });

  if (loading) {
    return <Loader message="Loading users..." />;
  }

  return (
    <div className="min-h-full" style={{ backgroundColor: '#F8FAFC' }}>
      {/* Page Header - Forest Light Style */}
      <div className="bg-white shadow-md p-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
            <svg className="w-8 h-8" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">User Management</h2>
            <p className="text-slate-600 font-medium text-lg">Manage system users and permissions</p>
          </div>
        </div>
      </div>

      {/* Controls Bar - Forest Light Style */}
      <div className="p-8 space-y-8">
        <div className="bg-white rounded-2xl shadow-md p-8">  
        <div className="flex items-center gap-3 mb-6">
          <div className="p-2 rounded-lg" style={{ backgroundColor: '#D1FAE5' }}>
            <svg className="w-5 h-5" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-slate-900 tracking-tight">Search & Filter</h3>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
          <button
            onClick={() => setShowModal(true)}
            className="text-white px-6 py-3.5 rounded-xl font-semibold tracking-tight transition-all shadow-lg hover:shadow-xl flex items-center gap-2 hover:-translate-y-0.5"
            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add New User
          </button>
          
          <input
            type="text"
            placeholder="Search by email or name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3.5 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent font-medium text-slate-900 placeholder-slate-400 transition-all"
            style={{ boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)' }}
          />
          
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-4 py-3.5 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent font-medium text-slate-900 transition-all min-w-[180px] cursor-pointer"
          >
            <option value="all">All Roles</option>
            <option value="admin">Administrator</option>
            <option value="forestry">Forestry Officer</option>
          </select>
        </div>
      </div>

      {/* User Table - Forest Light Style */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead style={{ backgroundColor: '#f1f5f9' }}>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Email</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Role</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Created</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-16 text-center" style={{ backgroundColor: '#f1f5f9' }}>
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl mb-4" style={{ backgroundColor: '#D1FAE5' }}>
                      <svg className="w-10 h-10" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    </div>
                    <p className="text-slate-700 text-lg font-semibold tracking-tight">No users found</p>
                    <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filter</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-slate-50 transition-colors" style={{ borderLeft: '4px solid transparent' }}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-slate-900">{getFullName(user)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-lg ${
                        user.role === 'admin' 
                          ? 'text-white' 
                          : 'text-white'
                      }`} style={{ backgroundColor: user.role === 'admin' ? '#dc2626' : '#059669' }}>
                        {user.role === 'admin' ? 'Administrator' : 'Forestry Officer'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-lg text-white`} style={{ backgroundColor: user.is_active ? '#059669' : '#94a3b8' }}>
                        {user.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-600">
                      {new Date(user.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(user)}
                          className="font-semibold text-xs tracking-tight transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100"
                          style={{ color: '#059669' }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleStatusToggleClick(user)}
                          className={`font-semibold text-xs tracking-tight transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100`}
                          style={{ color: user.is_active ? '#d97706' : '#059669' }}
                        >
                          {user.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteClick(user)}
                          className="font-semibold text-xs tracking-tight transition-colors px-3 py-1.5 rounded-lg hover:bg-red-50"
                          style={{ color: '#dc2626' }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      </div>

      {/* Add/Edit User Modal */}
      <Modal
        isOpen={showModal}
        onClose={resetForm}
        title={editingUser ? 'Edit User' : 'Add New User'}
        type="default"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TextInput
              label="Email Address"
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
              error={errors.email}
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                </svg>
              }
            />

            <SelectInput
              label="Role"
              name="role"
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              options={[
                { value: 'forestry', label: 'Forestry Officer' },
                { value: 'admin', label: 'Administrator' }
              ]}
              required
              error={errors.role}
              helpText={formData.role === 'admin' ? 'Note: Only 1 admin allowed. Existing admin will be deactivated.' : ''}
            />

            <TextInput
              label="First Name"
              type="text"
              name="first_name"
              value={formData.first_name}
              onChange={(e) => setFormData({...formData, first_name: e.target.value})}
              required
              error={errors.first_name}
            />

            <TextInput
              label="Middle Name"
              type="text"
              name="middle_name"
              value={formData.middle_name}
              onChange={(e) => setFormData({...formData, middle_name: e.target.value})}
            />

            <TextInput
              label="Last Name"
              type="text"
              name="last_name"
              value={formData.last_name}
              onChange={(e) => setFormData({...formData, last_name: e.target.value})}
              required
              error={errors.last_name}
            />

            {!editingUser && (
              <>
                <TextInput
                  label="Password"
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={(e) => setFormData({...formData, password: e.target.value})}
                  required
                  error={errors.password}
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  }
                />

                <TextInput
                  label="Confirm Password"
                  type="password"
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={(e) => setFormData({...formData, confirm_password: e.target.value})}
                  required
                  error={errors.confirm_password}
                  icon={
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                    </svg>
                  }
                />
              </>
            )}
          </div>

          <div className="flex justify-end gap-4 mt-8 pt-6 border-t border-slate-200">
            <button
              type="button"
              onClick={resetForm}
              className="px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold tracking-tight transition-all shadow-sm"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3.5 text-white rounded-xl font-semibold tracking-tight transition-all shadow-lg hover:shadow-xl"
              style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
            >
              {editingUser ? 'Update User' : 'Create User'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={confirmDelete}
        title="Delete User"
        message={`Are you sure you want to delete ${userToDelete?.email}? This action cannot be undone.`}
        confirmText="Delete User"
        cancelText="Cancel"
        type="warning"
      />

      {/* Status Toggle Confirmation Modal */}
      <ConfirmDialog
        isOpen={showStatusConfirm}
        onClose={() => setShowStatusConfirm(false)}
        onConfirm={confirmStatusToggle}
        title={`${userToToggle?.is_active ? 'Deactivate' : 'Activate'} User`}
        message={`Are you sure you want to ${userToToggle?.is_active ? 'deactivate' : 'activate'} ${userToToggle?.email}?`}
        confirmText={userToToggle?.is_active ? 'Deactivate' : 'Activate'}
        cancelText="Cancel"
        type="warning"
      />

      {/* Success Modal */}
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Success"
        type="success"
        size="sm"
      >
        <div className="text-center py-4">
          <p className="text-slate-700 font-medium mb-6">{modalMessage}</p>
          <button
            onClick={() => setShowSuccessModal(false)}
            className="px-6 py-3 text-white rounded-xl font-semibold tracking-tight transition-all shadow-lg hover:shadow-xl"
            style={{ background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)' }}
          >
            Close
          </button>
        </div>
      </Modal>

      {/* Error Modal */}
      <Modal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        title="Error"
        type="error"
        size="sm"
      >
        <div className="text-center py-4">
          <p className="text-slate-700 font-medium mb-6">{modalMessage}</p>
          <button
            onClick={() => setShowErrorModal(false)}
            className="px-6 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold tracking-tight transition-all shadow-sm"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default UserManagement;
