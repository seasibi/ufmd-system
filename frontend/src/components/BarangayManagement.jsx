import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Modal from './common/Modal';
import ConfirmDialog from './common/ConfirmDialog';
import TextInput from './common/TextInput';
import Loader from './common/Loader';

const BarangayManagement = () => {
  const [barangays, setBarangays] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showStatusConfirm, setShowStatusConfirm] = useState(false);
  const [barangayToDelete, setBarangayToDelete] = useState(null);
  const [barangayToToggle, setBarangayToToggle] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [editingBarangay, setEditingBarangay] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [formData, setFormData] = useState({
    name: '',
    is_active: true
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchBarangays();
  }, []);

  const fetchBarangays = async () => {
    try {
      const response = await axios.get('http://localhost:8000/api/utilities/barangays/', {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      setBarangays(response.data);
    } catch (error) {
      console.error('Error fetching barangays:', error);
      setModalMessage('Failed to fetch barangays');
      setShowErrorModal(true);
    } finally {
      setLoading(false);
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = 'Barangay name is required';
    
    // Check for duplicate names (case-insensitive)
    const existingBarangay = barangays.find(b => 
      b.name.toLowerCase() === formData.name.toLowerCase() && 
      (!editingBarangay || b.id !== editingBarangay.id)
    );
    
    if (existingBarangay) {
      newErrors.name = 'A barangay with this name already exists';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    try {
      const barangayData = {
        name: formData.name.trim(),
        is_active: formData.is_active
      };

      if (editingBarangay) {
        await axios.put(`http://localhost:8000/api/utilities/barangays/${editingBarangay.id}/update/`, barangayData, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
            'Content-Type': 'application/json'
          }
        });
        setModalMessage('Barangay updated successfully');
      } else {
        await axios.post('http://localhost:8000/api/utilities/barangays/create/', barangayData, {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
            'Content-Type': 'application/json'
          }
        });
        setModalMessage('Barangay created successfully');
      }

      fetchBarangays();
      setShowSuccessModal(true);
      resetForm();
    } catch (error) {
      console.error('Error saving barangay:', error);
      const errorMessage = error.response?.data?.name?.[0] || 'Failed to save barangay. Please try again.';
      setModalMessage(errorMessage);
      setShowErrorModal(true);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      is_active: true
    });
    setErrors({});
    setShowModal(false);
    setEditingBarangay(null);
  };

  const handleEdit = (barangay) => {
    setFormData({
      name: barangay.name,
      is_active: barangay.is_active
    });
    setEditingBarangay(barangay);
    setShowModal(true);
  };

  const handleDeleteClick = (barangay) => {
    setBarangayToDelete(barangay);
    setShowDeleteConfirm(true);
  };

  const confirmDelete = async () => {
    if (!barangayToDelete) return;

    try {
      await axios.delete(`http://localhost:8000/api/utilities/barangays/${barangayToDelete.id}/delete/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      setModalMessage('Barangay deleted successfully');
      setShowSuccessModal(true);
      fetchBarangays();
    } catch (error) {
      console.error('Error deleting barangay:', error);
      setModalMessage('Failed to delete barangay');
      setShowErrorModal(true);
    } finally {
      setShowDeleteConfirm(false);
      setBarangayToDelete(null);
    }
  };

  const handleStatusToggleClick = (barangay) => {
    setBarangayToToggle(barangay);
    setShowStatusConfirm(true);
  };

  const confirmStatusToggle = async () => {
    if (!barangayToToggle) return;

    try {
      await axios.put(`http://localhost:8000/api/utilities/barangays/${barangayToToggle.id}/update/`, {
        is_active: !barangayToToggle.is_active
      }, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
          'Content-Type': 'application/json'
        }
      });
      setModalMessage(`Barangay ${barangayToToggle.is_active ? 'deactivated' : 'activated'} successfully`);
      setShowSuccessModal(true);
      fetchBarangays();
    } catch (error) {
      console.error('Error toggling barangay status:', error);
      setModalMessage('Failed to update barangay status');
      setShowErrorModal(true);
    } finally {
      setShowStatusConfirm(false);
      setBarangayToToggle(null);
    }
  };

  const filteredBarangays = barangays.filter(barangay => {
    const matchesSearch = barangay.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || barangay.is_active === (statusFilter === 'active');
    return matchesSearch && matchesStatus;
  });

  if (loading) {
    return <Loader message="Loading barangays..." />;
  }

  return (
    <div className="min-h-full" style={{ backgroundColor: '#F8FAFC' }}>
      {/* Page Header - Forest Light Style */}
      <div className="bg-white shadow-md p-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="p-3 rounded-xl" style={{ backgroundColor: '#D1FAE5' }}>
            <svg className="w-8 h-8" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Barangay Management</h2>
            <p className="text-slate-600 font-medium text-lg">Manage Baguio City barangays for permit applications</p>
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
            Add New Barangay
          </button>
          
          <input
            type="text"
            placeholder="Search by barangay name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 px-4 py-3.5 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent font-medium text-slate-900 placeholder-slate-400 transition-all"
            style={{ boxShadow: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)' }}
          />
          
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-3.5 bg-white border-2 border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:border-transparent font-medium text-slate-900 transition-all min-w-[180px] cursor-pointer"
          >
            <option value="all">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        </div>
      </div>

      {/* Barangay Table - Forest Light Style */}
      <div className="bg-white rounded-2xl shadow-md overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead style={{ backgroundColor: '#f1f5f9' }}>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Barangay Name</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Status</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Created</th>
                <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-700">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-100">
              {filteredBarangays.length === 0 ? (
                <tr>
                  <td colSpan="4" className="px-6 py-16 text-center" style={{ backgroundColor: '#f1f5f9' }}>
                    <div className="inline-flex items-center justify-center w-20 h-20 rounded-xl mb-4" style={{ backgroundColor: '#D1FAE5' }}>
                      <svg className="w-10 h-10" style={{ color: '#059669' }} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                    <p className="text-slate-700 text-lg font-semibold tracking-tight">No barangays found</p>
                    <p className="text-slate-500 text-sm mt-1">Try adjusting your search or filter</p>
                  </td>
                </tr>
              ) : (
                filteredBarangays.map((barangay) => (
                  <tr key={barangay.id} className="hover:bg-slate-50 transition-colors" style={{ borderLeft: '4px solid transparent' }}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">{barangay.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1.5 text-xs font-semibold rounded-lg text-white`} style={{ backgroundColor: barangay.is_active ? '#059669' : '#94a3b8' }}>
                        {barangay.is_active ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-600">
                      {new Date(barangay.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-3">
                        <button
                          onClick={() => handleEdit(barangay)}
                          className="font-semibold text-xs tracking-tight transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100"
                          style={{ color: '#059669' }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleStatusToggleClick(barangay)}
                          className={`font-semibold text-xs tracking-tight transition-colors px-3 py-1.5 rounded-lg hover:bg-slate-100`}
                          style={{ color: barangay.is_active ? '#d97706' : '#059669' }}
                        >
                          {barangay.is_active ? 'Deactivate' : 'Activate'}
                        </button>
                        <button
                          onClick={() => handleDeleteClick(barangay)}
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

      {/* Add/Edit Barangay Modal */}
      <Modal
        isOpen={showModal}
        onClose={resetForm}
        title={editingBarangay ? 'Edit Barangay' : 'Add New Barangay'}
        type="default"
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6">
            <TextInput
              label="Barangay Name"
              type="text"
              name="name"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              required
              error={errors.name}
              placeholder="Enter barangay name"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              }
            />

            <div className="flex items-center">
              <input
                type="checkbox"
                id="is_active"
                name="is_active"
                checked={formData.is_active}
                onChange={(e) => setFormData({...formData, is_active: e.target.checked})}
                className="w-5 h-5 text-emerald-600 border-gray-300 rounded focus:ring-emerald-500"
              />
              <label htmlFor="is_active" className="ml-3 text-sm font-medium text-gray-700">
                Active
              </label>
            </div>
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
              {editingBarangay ? 'Update Barangay' : 'Create Barangay'}
            </button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirmation Modal */}
      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={confirmDelete}
        title="Delete Barangay"
        message={`Are you sure you want to delete "${barangayToDelete?.name}"? This action cannot be undone.`}
        confirmText="Delete Barangay"
        cancelText="Cancel"
        type="warning"
      />

      {/* Status Toggle Confirmation Modal */}
      <ConfirmDialog
        isOpen={showStatusConfirm}
        onClose={() => setShowStatusConfirm(false)}
        onConfirm={confirmStatusToggle}
        title={`${barangayToToggle?.is_active ? 'Deactivate' : 'Activate'} Barangay`}
        message={`Are you sure you want to ${barangayToToggle?.is_active ? 'deactivate' : 'activate'} "${barangayToToggle?.name}"?`}
        confirmText={barangayToToggle?.is_active ? 'Deactivate' : 'Activate'}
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

export default BarangayManagement;
