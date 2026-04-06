import { useState, useEffect, useCallback } from 'react';
import { getInitialPermitState, calculateVolume } from '../../utils/permitUtils';

export const usePermitForm = (permitType) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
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
  
  const [typeSpecificData, setTypeSpecificData] = useState(
    getInitialPermitState(permitType)
  );
  
  const [legalData, setLegalData] = useState({
    co_06s_2010_sec_11: false,
    co_06s_2010_sec_18: false,
    total_amount: '',
    date_paid: '',
    official_receipt_no: '',
    date_released: '',
    date_implemented: '',
  });
  
  const [plantingData, setPlantingData] = useState({
    replanting_count: '',
    turnover_count: '',
    planting_remarks: '',
  });
  
  const [documents, setDocuments] = useState([]);
  const [calculatedVolume, setCalculatedVolume] = useState(0);
  
  useEffect(() => {
    const dbh = typeSpecificData.dbh;
    const height = typeSpecificData.merchantable_height;
    
    if (dbh && height) {
      setCalculatedVolume(calculateVolume(dbh, height));
    } else {
      setCalculatedVolume(0);
    }
  }, [typeSpecificData.dbh, typeSpecificData.merchantable_height]);
  
  useEffect(() => {
    return () => {
      documents.forEach(doc => {
        if (doc.preview) {
          URL.revokeObjectURL(doc.preview);
        }
      });
    };
  }, [documents]);
  
  const updatePermitData = useCallback((updates) => {
    setPermitData(prev => ({ ...prev, ...updates }));
  }, []);
  
  const updateTypeSpecificData = useCallback((updates) => {
    setTypeSpecificData(prev => ({ ...prev, ...updates }));
  }, []);
  
  const updateLegalData = useCallback((updates) => {
    setLegalData(prev => ({ ...prev, ...updates }));
  }, []);
  
  const updatePlantingData = useCallback((updates) => {
    setPlantingData(prev => ({ ...prev, ...updates }));
  }, []);
  
  const addDocument = useCallback((file, documentType) => {
    const newDocument = {
      file,
      document_type: documentType,
      preview: file.type.startsWith('image/') ? URL.createObjectURL(file) : null,
      name: file.name
    };
    
    setDocuments(prev => [...prev, newDocument]);
  }, []);
  
  const removeDocument = useCallback((index) => {
    setDocuments(prev => {
      const doc = prev[index];
      if (doc.preview) {
        URL.revokeObjectURL(doc.preview);
      }
      return prev.filter((_, i) => i !== index);
    });
  }, []);
  
  return {
    step,
    setStep,
    loading,
    setLoading,
    error,
    setError,
    permitData,
    updatePermitData,
    typeSpecificData,
    updateTypeSpecificData,
    legalData,
    updateLegalData,
    plantingData,
    updatePlantingData,
    documents,
    addDocument,
    removeDocument,
    calculatedVolume
  };
};
