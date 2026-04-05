import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../contexts/AuthContext.jsx';

const PermitForm = ({ permitType, permitId = null, onSuccess, onCancel }) => {
  const { user } = useAuth();
  
  // Form states
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  // Main permit data
  const [permitData, setPermitData] = useState({
    permit_type: permitType,
    control_no: '',
    series_no: '',
    ufmd_no: '',
    first_name: '',
    middle_name: '',
    last_name: '',
    house_no: '',
    street: '',
    barangay: '',
    city: 'Baguio',
    classification: 'non_construction',
  });
  
  // Type-specific data
  const [treeCuttingData, setTreeCuttingData] = useState({
    specific_request: '',
    cut_count: '',
    species_name: '',
    prune_count: '',
    prune_species: '',
    condition: '',
    land_status: '',
    dbh: '',
    merchantable_height: '',
  });
  
  const [treePruningData, setTreePruningData] = useState({
    pruning_type: '',
    tree_count: '',
    species_name: '',
    date_released: '',
    date_implemented: '',
    remarks: '',
    replanting_count: '',
    turnover_count: '',
    planting_remarks: '',
  });
  
  const [treeRetrievalData, setTreeRetrievalData] = useState({
    retrieve_count: '',
    species_name: '',
    condition: '',
    land_status: '',
    dbh: '',
    merchantable_height: '',
  });
  
  // Legal requirements
  const [legalData, setLegalData] = useState({
    co_06s_2010_sec_11: false,
    co_06s_2010_sec_18: false,
    total_amount: '',
    date_paid: '',
    official_receipt_no: '',
    date_released: '',
    date_implemented: '',
  });
  
  // Planting requirements
  const [plantingData, setPlantingData] = useState({
    replanting_count: '',
    turnover_count: '',
    planting_remarks: '',
  });
  
  // File uploads
  const [documents, setDocuments] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});
  
  // Volume calculation
  const [calculatedVolume, setCalculatedVolume] = useState(0);
  
  useEffect(() => {
    if (treeCuttingData.dbh && treeCuttingData.merchantable_height) {
      const volume = parseFloat(treeCuttingData.dbh) ** 2 * parseFloat(treeCuttingData.merchantable_height) * 0.00005109;
      setCalculatedVolume(volume.toFixed(4));
    }
  }, [treeCuttingData.dbh, treeCuttingData.merchantable_height]);
  
  const handleFileUpload = (e) => {
    const files = Array.from(e.target.files);
    const newDocuments = [...documents];
    
    files.forEach((file, index) => {
      const documentType = e.target.getAttribute(`data-document-type-${index}`);
      newDocuments.push({
        file,
        document_type: documentType,
        preview: URL.createObjectURL(file),
        name: file.name
      });
    });
    
    setDocuments(newDocuments);
  };
  
  const removeDocument = (index) => {
    const newDocuments = documents.filter((_, i) => i !== index);
    setDocuments(newDocuments);
  };
  
  const validateStep1 = () => {
    const requiredFields = ['control_no', 'series_no', 'ufmd_no', 'first_name', 'last_name', 'house_no', 'street', 'barangay'];
    const missingFields = requiredFields.filter(field => !permitData[field]);
    
    if (missingFields.length > 0) {
      return `Please fill in: ${missingFields.join(', ')}`;
    }
    
    if (permitData.classification === 'construction') {
      const requiredDocs = ['building_permit', 'site_plan'];
      const uploadedDocTypes = documents.map(doc => doc.document_type);
      const missingDocs = requiredDocs.filter(doc => !uploadedDocTypes.includes(doc));
      
      if (missingDocs.length > 0) {
        return 'Building Permit and Site Development Plan are required for construction classification';
      }
    }
    
    return null;
  };
  
  const validateStep2 = () => {
    if (permitType === 'ETCP') {
      if (!treeCuttingData.specific_request) return 'Please select specific request type';
      if (treeCuttingData.specific_request.includes('ETCP') && (!treeCuttingData.cut_count || treeCuttingData.cut_count <= 0)) {
        return 'Cut count is required for ETCP';
      }
      if ((treeCuttingData.specific_request.includes('PP') || treeCuttingData.specific_request === 'Prune') && 
          (!treeCuttingData.prune_count || treeCuttingData.prune_count <= 0)) {
        return 'Prune count is required for PP';
      }
    }
    
    if (permitType === 'TP') {
      if (!treePruningData.pruning_type) return 'Please select pruning type';
      if (!treePruningData.tree_count || treePruningData.tree_count <= 0) return 'Tree count is required';
      if (!treePruningData.species_name) return 'Species name is required';
    }
    
    if (permitType === 'RP') {
      if (!treeRetrievalData.retrieve_count || treeRetrievalData.retrieve_count <= 0) return 'Retrieve count is required';
      if (!treeRetrievalData.species_name) return 'Species name is required';
    }
    
    return null;
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const validationError = step === 1 ? validateStep1() : validateStep2();
    if (validationError) {
      setError(validationError);
      return;
    }
    
    setLoading(true);
    setError('');
    
    try {
      const formData = new FormData();
      
      // Add main permit data
      Object.keys(permitData).forEach(key => {
        if (permitData[key]) {
          formData.append(key, permitData[key]);
        }
      });
      
      // Add type-specific data
      if (permitType === 'ETCP') {
        Object.keys(treeCuttingData).forEach(key => {
          if (treeCuttingData[key]) {
            formData.append(key, treeCuttingData[key]);
          }
        });
      } else if (permitType === 'TP') {
        Object.keys(treePruningData).forEach(key => {
          if (treePruningData[key]) {
            formData.append(key, treePruningData[key]);
          }
        });
      } else if (permitType === 'RP') {
        Object.keys(treeRetrievalData).forEach(key => {
          if (treeRetrievalData[key]) {
            formData.append(key, treeRetrievalData[key]);
          }
        });
      }
      
      // Add legal and planting data
      Object.keys(legalData).forEach(key => {
        if (legalData[key] !== undefined) {
          formData.append(key, legalData[key]);
        }
      });
      
      Object.keys(plantingData).forEach(key => {
        if (plantingData[key]) {
          formData.append(key, plantingData[key]);
        }
      });
      
      // Add documents
      documents.forEach((doc, index) => {
        if (doc.file) {
          formData.append(`documents`, doc.file);
          formData.append(`document_type_${index}`, doc.document_type);
        }
      });
      
      const url = permitId 
        ? `http://localhost:8000/api/permits/${permitId}/update/`
        : 'http://localhost:8000/api/permits/create/';
      
      const method = permitId ? 'put' : 'post';
      const response = await axios[method](url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          'Authorization': `Bearer ${localStorage.getItem('access_token')}`
        }
      });
      
      onSuccess(response.data);
      
    } catch (err) {
      setError('Failed to submit permit. Please try again.');
      console.error('Permit submission error:', err);
    } finally {
      setLoading(false);
    }
  };
  
  const renderStep1 = () => (
    <div className="mt-3">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Step 1: Data Entry</h3>
      
      {/* Common Fields */}
      <div className="bg-white rounded-lg p-6 shadow-sm space-y-4 mb-8">
        <h4 className="text-lg font-medium text-gray-700 mb-3">Permit Information</h4>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Control No *</label>
            <input
              type="text"
              value={permitData.control_no}
              onChange={(e) => setPermitData({...permitData, control_no: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter CEPMO Control No"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Series No *</label>
            <input
              type="text"
              value={permitData.series_no}
              onChange={(e) => setPermitData({...permitData, series_no: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter Series No"
              required
            />
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">UFMD No *</label>
            <input
              type="text"
              value={permitData.ufmd_no}
              onChange={(e) => setPermitData({...permitData, ufmd_no: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter UFMD No"
              required
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Classification</label>
            <select
              value={permitData.classification}
              onChange={(e) => setPermitData({...permitData, classification: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="non_construction">Non-Construction</option>
              <option value="construction">Construction</option>
            </select>
          </div>
        </div>
        
        <div className="space-y-4">
          <h4 className="text-lg font-medium text-gray-700 mb-3">Applicant Information</h4>
          
          <h4 className="mb-3 text-sm font-medium text-gray-700 border-b-2 border-gray-300">Applicant's Fullname</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
              <input
                type="text"
                value={permitData.first_name}
                onChange={(e) => setPermitData({...permitData, first_name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter first name"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Middle Name</label>
              <input
                type="text"
                value={permitData.middle_name}
                onChange={(e) => setPermitData({...permitData, middle_name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter middle name (optional)"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
              <input
                type="text"
                value={permitData.last_name}
                onChange={(e) => setPermitData({...permitData, last_name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter last name"
                required
              />
            </div>
          </div>
          
          <h4 className="mb-3 text-sm font-medium text-gray-700 border-b-2 border-gray-300">Applicant's Address</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">House No *</label>
              <input
                type="text"
                value={permitData.house_no}
                onChange={(e) => setPermitData({...permitData, house_no: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter house number"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Street *</label>
              <input
                type="text"
                value={permitData.street}
                onChange={(e) => setPermitData({...permitData, street: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter street address"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Barangay *</label>
              <input
                type="text"
                value={permitData.barangay}
                onChange={(e) => setPermitData({...permitData, barangay: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter barangay"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">City</label>
              <input
                type="text"
                value={permitData.city}
                onChange={(e) => setPermitData({...permitData, city: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Enter city"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Type-specific fields */}
      {permitType === 'ETCP' && renderTreeCuttingFields()}
      {permitType === 'TP' && renderTreePruningFields()}
      {permitType === 'RP' && renderTreeRetrievalFields()}
      
      {/* Document Upload */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h4 className="text-lg font-medium text-gray-700 mb-4">Document Upload</h4>
        
        <div className="space-y-4">
          {[
            { type: 'request_letter', label: 'Request Letter', required: true },
            { type: 'ownership_evidence', label: 'Ownership Evidence', required: true },
            { type: 'barangay_cert', label: 'Barangay Certificate', required: true },
            { type: 'latest_photo', label: 'Latest Photo', required: true },
            ...(permitData.classification === 'construction' ? [
              { type: 'building_permit', label: 'Building Permit', required: true },
              { type: 'site_plan', label: 'Site Development Plan', required: true }
            ] : [])
          ].map((doc, index) => (
            <div key={doc.type} className="border-2 border-dashed border-gray-300 rounded-lg p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                {doc.label} {doc.required && '*'}
              </label>
              <input
                type="file"
                data-document-type={doc.type}
                onChange={handleFileUpload}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                accept=".pdf,.jpg,.jpeg,.png"
                required={doc.required}
              />
              <p className="text-xs text-gray-500 mt-1">
                Accepted formats: PDF, JPG, PNG (Max 10MB)
              </p>
            </div>
          ))}
        </div>
        
        {/* Image Gallery Preview */}
        {documents.length > 0 && (
          <div className="bg-white rounded-lg p-6 shadow-sm">
            <h4 className="text-lg font-medium text-gray-700 mb-4">Document Preview</h4>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {documents.map((doc, index) => (
                <div key={index} className="relative group">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    {doc.document_type.startsWith('image/') ? (
                      <img 
                        src={doc.preview} 
                        alt={doc.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-200">
                        <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 0h6m2 2H7a2 2 0 01-2v16a2 2 0 012-2h14a2 2 0 002-2v-16a2 2 0 01-2z" />
                        </svg>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-center mt-2 font-medium text-gray-700">
                    Preview: {doc.label}
                  </p>
                  <button
                    type="button"
                    onClick={() => removeDocument(index)}
                    className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
      
      <div className="flex justify-between mt-5">
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Cancel
        </button>
        
        <button
          type="button"
          onClick={() => setStep(2)}
          className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
          style={{ backgroundColor: '#16a34a' }}
        >
          Next Step
        </button>
      </div>
    </div>
  );
  
  const renderTreeCuttingFields = () => (
    <div className="bg-white rounded-lg p-6 shadow-sm space-y-4 mb-8">
      <h4 className="text-lg font-medium text-gray-700 mb-4">Tree Cutting Details</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Specific Request</label>
          <select
            value={treeCuttingData.specific_request}
            onChange={(e) => setTreeCuttingData({...treeCuttingData, specific_request: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option selected hidden value="">Select request type</option>
            <option value="ETCP">ETCP</option>
            <option value="PP">PP</option>
            <option value="ETCP_PP">ETCP & PP</option>
            <option value="RET">RET</option>
            <option value="ETCP_RET">ETCP & RET</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
          <select
            value={treeCuttingData.condition}
            onChange={(e) => setTreeCuttingData({...treeCuttingData, condition: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option selected hidden value="">Select condition</option>
            <option value="dead">Dead</option>
            <option value="live">Live</option>
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Land Status</label>
          <select
            value={treeCuttingData.land_status}
            onChange={(e) => setTreeCuttingData({...treeCuttingData, land_status: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option selected hidden value="">Select land status</option>
            <option value="private">Private</option>
            <option value="public">Public</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Species Name</label>
          <input
            type="text"
            value={treeCuttingData.species_name}
            onChange={(e) => setTreeCuttingData({...treeCuttingData, species_name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter species name"
          />
        </div>
      </div>
      
      {/* ETCP Fields */}
      {treeCuttingData.specific_request && treeCuttingData.specific_request.includes('ETCP') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Cut Count</label>
            <input
              type="number"
              value={treeCuttingData.cut_count}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, cut_count: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter cut count"
              min="0"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Species Name (ETCP)</label>
            <input
              type="text"
              value={treeCuttingData.species_name}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, species_name: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter species name"
            />
          </div>
        </div>
      )}
      
      {/* PP Fields */}
      {treeCuttingData.specific_request && (treeCuttingData.specific_request.includes('PP') || treeCuttingData.specific_request === 'Prune') && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Prune Count</label>
            <input
              type="number"
              value={treeCuttingData.prune_count}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, prune_count: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter prune count"
              min="0"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Species Name (PP)</label>
            <input
              type="text"
              value={treeCuttingData.prune_species}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, prune_species: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter species name"
            />
          </div>
        </div>
      )}
      
      {/* Volume Calculation */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-lg font-medium text-gray-700 mb-2">Volume Calculation</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Diameter at Breast Height (cm)</label>
            <input
              type="number"
              value={treeCuttingData.dbh}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, dbh: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter DBH in cm"
              step="0.01"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Merchantable Height (m)</label>
            <input
              type="number"
              value={treeCuttingData.merchantable_height}
              onChange={(e) => setTreeCuttingData({...treeCuttingData, merchantable_height: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter height in meters"
              step="0.01"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Calculated Volume</label>
            <div className="px-3 py-2 bg-gray-100 rounded-md">
              {calculatedVolume} cubic meters
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Formula: DBH² × MH × 0.00005109 = Volume (m³)
        </p>
      </div>
    </div>
  );
  
  const renderTreePruningFields = () => (
    <div className="bg-white rounded-lg p-6 shadow-sm space-y-4 mb-8">
      <h4 className="text-lg font-medium text-gray-700 mb-4">Tree Pruning Details</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Pruning Type</label>
          <select
            value={treePruningData.pruning_type}
            onChange={(e) => setTreePruningData({...treePruningData, pruning_type: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option hidden selected value="">Select pruning type</option>
            <option value="prune">Prune Only</option>
            <option value="top">Top Only</option>
            <option value="both">Prune & Top</option>
          </select>
        </div>
        </div>
        
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Tree Count</label>
          <input
            type="number"
            value={treePruningData.tree_count}
            onChange={(e) => setTreePruningData({...treePruningData, tree_count: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter tree count"
            min="1"
          />
        </div>
               <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Species Name</label>
          <input
            type="text"
            value={treePruningData.species_name}
            onChange={(e) => setTreePruningData({...treePruningData, species_name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter species name"
          />
          
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Remarks</label>
          <textarea
            value={treePruningData.remarks}
            onChange={(e) => setTreePruningData({...treePruningData, remarks: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter remarks"
            rows="3"
          />
        </div>
      </div>
      
      {/* Execution Details */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-lg font-medium text-gray-700 mb-4">Execution Details</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Released</label>
            <input
              type="date"
              value={treePruningData.date_released}
              onChange={(e) => setTreePruningData({...treePruningData, date_released: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Date Implemented</label>
            <input
              type="date"
              value={treePruningData.date_implemented}
              onChange={(e) => setTreePruningData({...treePruningData, date_implemented: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>
      
      {/* Planting Requirements */}
      <div className="bg-white rounded-lg p-6 shadow-sm">
        <h4 className="text-lg font-medium text-gray-700 mb-4">Planting Requirements</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Replanting Count</label>
            <input
              type="number"
              value={treePruningData.replanting_count}
              onChange={(e) => setTreePruningData({...treePruningData, replanting_count: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter replanting count"
              min="0"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Turn-over Count</label>
            <input
              type="number"
              value={treePruningData.turnover_count}
              onChange={(e) => setTreePruningData({...treePruningData, turnover_count: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter turn-over count"
              min="0"
            />
          </div>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Planting Remarks</label>
          <textarea
            value={treePruningData.planting_remarks}
            onChange={(e) => setTreePruningData({...treePruningData, planting_remarks: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter planting remarks"
            rows="3"
          />
        </div>
      </div>
    </div>
  );
  
  const renderTreeRetrievalFields = () => (
    <div className="bg-white rounded-lg p-6 shadow-sm space-y-4 mb-8">
      <h4 className="text-lg font-medium text-gray-700 mb-4">Tree Retrieval Details</h4>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Retrieve Count</label>
          <input
            type="number"
            value={treeRetrievalData.retrieve_count}
            onChange={(e) => setTreeRetrievalData({...treeRetrievalData, retrieve_count: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter retrieve count"
            min="1"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Species Name</label>
          <input
            type="text"
            value={treeRetrievalData.species_name}
            onChange={(e) => setTreeRetrievalData({...treeRetrievalData, species_name: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
            placeholder="Enter species name"
          />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Condition</label>
          <select
            value={treeRetrievalData.condition}
            onChange={(e) => setTreeRetrievalData({...treeRetrievalData, condition: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select condition</option>
            <option value="dead">Dead</option>
            <option value="live">Live</option>
          </select>
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Land Status</label>
          <select
            value={treeRetrievalData.land_status}
            onChange={(e) => setTreeRetrievalData({...treeRetrievalData, land_status: e.target.value})}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
          >
            <option value="">Select land status</option>
            <option value="private">Private</option>
            <option value="public">Public</option>
          </select>
        </div>
      </div>
      
      {/* Volume Calculation */}
      <div className="bg-gray-50 rounded-lg p-4">
        <h4 className="text-lg font-medium text-gray-700 mb-2">Volume Calculation</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Diameter at Breast Height (cm)</label>
            <input
              type="number"
              value={treeRetrievalData.dbh}
              onChange={(e) => setTreeRetrievalData({...treeRetrievalData, dbh: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter DBH in cm"
              step="0.01"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Merchantable Height (m)</label>
            <input
              type="number"
              value={treeRetrievalData.merchantable_height}
              onChange={(e) => setTreeRetrievalData({...treeRetrievalData, merchantable_height: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Enter height in meters"
              step="0.01"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Calculated Volume</label>
            <div className="px-3 py-2 bg-gray-100 rounded-md">
              {calculatedVolume} cubic meters
            </div>
          </div>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Formula: DBH² × MH × 0.00005109 = Volume (m³)
        </p>
      </div>
    </div>
  );
  
  const renderStep2 = () => (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold text-gray-800 mb-4">Step 2: Confirmation</h3>
      
      {/* Header */}
      <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-3">
          {permitType === 'ETCP' ? 'Tree Cutting Permit' : 
           permitType === 'TP' ? 'Tree Pruning Permit' : 'Tree Retrieval Permit'}
        </h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>Permit Type:</strong> {permitType}</p>
          <p><strong>Control No:</strong> {permitData.control_no}</p>
          <p><strong>Series No:</strong> {permitData.series_no}</p>
          <p><strong>UFMD No:</strong> {permitData.ufmd_no}</p>
          <p><strong>Applicant:</strong> {permitData.first_name} {permitData.middle_name} {permitData.last_name}</p>
          <p><strong>Address:</strong> {permitData.house_no} {permitData.street}, {permitData.barangay}, {permitData.city}</p>
          <p><strong>Classification:</strong> {permitData.classification === 'construction' ? 'Construction' : 'Non-Construction'}</p>
        </div>
      </div>
      
      {/* Technical Details */}
      <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-3">Technical Details</h4>
        <div className="text-sm text-gray-600 space-y-1">
          {permitType === 'ETCP' && (
            <>
              <p><strong>Specific Request:</strong> {treeCuttingData.specific_request}</p>
              {treeCuttingData.cut_count && <p><strong>Cut Count:</strong> {treeCuttingData.cut_count}</p>}
              {treeCuttingData.prune_count && <p><strong>Prune Count:</strong> {treeCuttingData.prune_count}</p>}
              {treeCuttingData.species_name && <p><strong>Species Name:</strong> {treeCuttingData.species_name}</p>}
              {calculatedVolume > 0 && <p><strong>Calculated Volume:</strong> {calculatedVolume} m³</p>}
            </>
          )}
          
          {permitType === 'TP' && (
            <>
              <p><strong>Pruning Type:</strong> {treePruningData.pruning_type}</p>
              <p><strong>Tree Count:</strong> {treePruningData.tree_count}</p>
              <p><strong>Species Name:</strong> {treePruningData.species_name}</p>
            </>
          )}
          
          {permitType === 'RP' && (
            <>
              <p><strong>Retrieve Count:</strong> {treeRetrievalData.retrieve_count}</p>
              <p><strong>Species Name:</strong> {treeRetrievalData.species_name}</p>
              {calculatedVolume > 0 && <p><strong>Calculated Volume:</strong> {calculatedVolume} m³</p>}
            </>
          )}
          
          <p><strong>Condition:</strong> {treeCuttingData.condition || treePruningData.condition || treeRetrievalData.condition}</p>
          <p><strong>Land Status:</strong> {treeCuttingData.land_status || treeRetrievalData.land_status}</p>
        </div>
      </div>
      
      {/* Legal & Financial */}
      <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
        <h4 className="text-lg font-medium text-gray-700 mb-3">Legal & Financial Details</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>City Ordinance Compliance:</strong></p>
          <div className="ml-4 space-x-4">
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                checked={legalData.co_06s_2010_sec_11}
                onChange={(e) => setLegalData({...legalData, co_06s_2010_sec_11: e.target.checked})}
                className="mr-2"
              />
              <span>C.O. 06s 2010 Sec. 11</span>
            </label>
            <label className="inline-flex items-center">
              <input
                type="checkbox"
                checked={legalData.co_06s_2010_sec_18}
                onChange={(e) => setLegalData({...legalData, co_06s_2010_sec_18: e.target.checked})}
                className="mr-2"
              />
              <span>C.O. 06s 2010 Sec. 18</span>
            </label>
          </div>
          
          {legalData.total_amount && <p><strong>Total Amount:</strong> ₱{legalData.total_amount}</p>}
          {legalData.date_paid && <p><strong>Date Paid:</strong> {legalData.date_paid}</p>}
          {legalData.official_receipt_no && <p><strong>Official Receipt No:</strong> {legalData.official_receipt_no}</p>}
          {legalData.date_released && <p><strong>Date Released:</strong> {legalData.date_released}</p>}
          {legalData.date_implemented && <p><strong>Date Implemented:</strong> {legalData.date_implemented}</p>}
        </div>
      </div>
      
      {/* Planting Requirements */}
      {(permitType === 'TP' || permitType === 'ETCP') && (
        <div className="bg-white rounded-lg p-6 shadow-sm mb-6">
          <h4 className="text-lg font-medium text-gray-700 mb-3">Planting Requirements</h4>
          <div className="text-sm text-gray-600 space-y-1">
            {plantingData.replanting_count && <p><strong>Replanting Count:</strong> {plantingData.replanting_count}</p>}
            {plantingData.turnover_count && <p><strong>Turn-over Count:</strong> {plantingData.turnover_count}</p>}
            {plantingData.planting_remarks && <p><strong>Planting Remarks:</strong> {plantingData.planting_remarks}</p>}
          </div>
        </div>
      )}
      
      {/* Attachment Gallery */}
      {documents.length > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h4 className="text-lg font-medium text-gray-700 mb-3">Attachment Gallery</h4>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {documents.map((doc, index) => (
              <div key={index} className="border rounded-lg overflow-hidden">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                  {doc.document_type.startsWith('image/') ? (
                    <img 
                      src={doc.preview} 
                      alt={doc.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  ) : (
                    <div className="text-center p-4">
                      <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 0h6m2 2H7a2 2 0 01-2v16a2 2 0 012-2h14a2 2 0 002-2v-16a2 2 0 01-2z" />
                      </svg>
                      <p className="text-xs mt-2">{doc.name}</p>
                    </div>
                  )}
                </div>
                <p className="text-xs text-center mt-2 font-medium text-gray-700 bg-gray-50 py-2">
                  {doc.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      )}
      
      <div className="flex justify-between">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
        >
          Previous
        </button>
        
        <button
          type="submit"
          disabled={loading}
          className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-70 disabled:cursor-not-allowed"
          style={{ backgroundColor: loading ? '#9ca3af' : '#16a34a' }}
        >
          {loading ? 'Submitting...' : 'Submit Permit'}
        </button>
      </div>
    </div>
  );
  
  return (
    <div className="p-6">
      <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">
            {permitId ? 'Edit' : 'New'}  
            {permitType === 'ETCP' ? ' Tree Cutting Permit' : 
             permitType === 'TP' ? ' Tree Pruning Permit' : ' Tree Retrieval Permit'}
          </h2>

        
        <form onSubmit={handleSubmit}>
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
        </form>
      </div>
    </div>
  );
};

export default PermitForm;
