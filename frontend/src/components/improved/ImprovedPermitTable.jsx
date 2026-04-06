import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext.jsx';
import Loader from '../common/Loader';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import { debounce } from '../../utils/permitUtils';

const ImprovedPermitTable = ({ permitType }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [permits, setPermits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [permitToDelete, setPermitToDelete] = useState(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showErrorModal, setShowErrorModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  
  const fetchPermits = useCallback(async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      
      if (permitType) {
        params.append('type', permitType);
      }
      
      if (statusFilter !== 'all') {
        params.append('status', statusFilter);
      }
      
      const response = await axios.get(`http://localhost:8000/api/permits/?${params.toString()}`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      setPermits(response.data);
      setError('');
    } catch (err) {
      setError('Failed to fetch permits');
      setModalMessage(err.response?.data?.message || 'Failed to fetch permits');
      setShowErrorModal(true);
      console.error('Error fetching permits:', err);
    } finally {
      setLoading(false);
    }
  }, [permitType, statusFilter]);
  
  useEffect(() => {
    fetchPermits();
  }, [fetchPermits]);
  
  const handleDeleteClick = (permit) => {
    setPermitToDelete(permit);
    setShowDeleteDialog(true);
  };
  
  const handleDeleteConfirm = async () => {
    if (!permitToDelete) return;
    
    try {
      await axios.delete(`http://localhost:8000/api/permits/${permitToDelete.permit_id}/delete/`, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      setPermits(permits.filter(permit => permit.permit_id !== permitToDelete.permit_id));
      setModalMessage(`Permit ${permitToDelete.control_no} has been successfully deleted.`);
      setShowSuccessModal(true);
      setPermitToDelete(null);
    } catch (err) {
      setModalMessage(err.response?.data?.message || 'Failed to delete permit. Please try again.');
      setShowErrorModal(true);
      console.error('Error deleting permit:', err);
    }
  };
  
  const debouncedSearch = useCallback(
    debounce((value) => {
      setSearchTerm(value);
    }, 300),
    []
  );
  
  const filteredPermits = permits.filter(permit => {
    if (!searchTerm) return true;
    
    const search = searchTerm.toLowerCase();
    return (
      permit.control_no?.toLowerCase().includes(search) ||
      permit.series_no?.toLowerCase().includes(search) ||
      permit.ufmd_no?.toLowerCase().includes(search) ||
      permit.first_name?.toLowerCase().includes(search) ||
      permit.last_name?.toLowerCase().includes(search)
    );
  });
  
  const getStatusColor = (status) => {
    const colors = {
      pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
      approved: 'bg-green-100 text-green-800 border-green-300',
      rejected: 'bg-red-100 text-red-800 border-red-300'
    };
    return colors[status] || 'bg-gray-100 text-gray-800 border-gray-300';
  };
  
  const getStatusBadge = (status) => {
    const badges = {
      pending: 'bg-yellow-500 text-white',
      approved: 'bg-green-500 text-white',
      rejected: 'bg-red-500 text-white'
    };
    return badges[status] || 'bg-gray-500 text-white';
  };
  
  const getPermitTypeTitle = () => {
    const titles = {
      ETCP: 'Emergency Tree Cutting Permits',
      TCC: 'Tree Cutting Clearance Permits',
      TP: 'Tree Pruning Permits',
      RP: 'Tree Retrieval Permits'
    };
    return titles[permitType] || 'All Permits';
  };
  
  if (loading) {
    return <Loader fullScreen message="Loading permits..." />;
  }
  
  return (
    <div className="min-h-full">
      <div className="bg-white shadow-md p-8">
      <div className="flex items-center justify-between gap-4 mb-2">
  <div>
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
          {getPermitTypeTitle()}
        </h2>
</div>
        <button
          onClick={() => navigate(`/permits/${permitType}/new`)}
          className="bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-lg font-medium transition-all duration-200 shadow-sm hover:shadow-md"
          style={{ backgroundColor: '#16a34a' }}
        >
          <span className="flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Add New Permit
          </span>
        </button>
      </div>
      </div>

      <div className='p-8 space-y-8'>
      <div className="bg-white rounded-lg shadow-sm mb-6">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
              <input
                type="text"
                onChange={(e) => debouncedSearch(e.target.value)}
                placeholder="Search by Control No, Series No, UFMD No, or Name..."
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
              />
            </div>
            
            <div className="sm:w-48">
              <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500 transition-all"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="approved">Approved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Control No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Series No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  UFMD No
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applicant
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Classification
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredPermits.length === 0 ? (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center">
                    <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <p className="text-gray-500 text-lg">No permits found</p>
                  </td>
                </tr>
              ) : (
                filteredPermits.map((permit) => (
                  <tr key={permit.permit_id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {permit.control_no}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {permit.series_no}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {permit.ufmd_no}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="max-w-xs truncate">
                        {permit.first_name} {permit.middle_name} {permit.last_name}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <span className={`px-3 py-1 text-xs rounded-full border ${getStatusColor(permit.classification)}`}>
                        {permit.classification === 'construction' ? 'Construction' : 'Non-Construction'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusBadge(permit.status)}`}>
                        {permit.status?.toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {new Date(permit.created_at).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'short',
                        day: 'numeric'
                      })}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-3">
                        <button
                          onClick={() => navigate(`/permits/${permitType}/edit/${permit.permit_id}`)}
                          className="text-green-600 hover:text-green-900 font-medium transition-colors"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteClick(permit)}
                          className="text-red-600 hover:text-red-900 font-medium transition-colors"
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
      
      <ConfirmDialog
        isOpen={showDeleteDialog}
        onClose={() => setShowDeleteDialog(false)}
        onConfirm={handleDeleteConfirm}
        title="Delete Permit"
        message={`Are you sure you want to delete permit ${permitToDelete?.control_no}? This action cannot be undone.`}
        confirmText="Delete"
        cancelText="Cancel"
        type="warning"
      />
      
      <Modal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        title="Success"
        type="success"
        size="sm"
      >
        <div className="text-center">
          <p className="text-gray-700 mb-4">{modalMessage}</p>
          <button
            onClick={() => setShowSuccessModal(false)}
            className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors font-medium"
            style={{ backgroundColor: '#16a34a' }}
          >
            Close
          </button>
        </div>
      </Modal>
      
      <Modal
        isOpen={showErrorModal}
        onClose={() => setShowErrorModal(false)}
        title="Error"
        type="error"
        size="sm"
      >
        <div className="text-center">
          <p className="text-gray-700 mb-4">{modalMessage}</p>
          <button
            onClick={() => setShowErrorModal(false)}
            className="px-6 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </Modal>
    </div>
  );
};

export default ImprovedPermitTable;
