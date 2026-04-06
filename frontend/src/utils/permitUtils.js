export const calculateVolume = (dbh, merchantableHeight) => {
  if (!dbh || !merchantableHeight) return 0;
  const volume = parseFloat(dbh) ** 2 * parseFloat(merchantableHeight) * 0.00005109;
  return parseFloat(volume.toFixed(4));
};

export const getPermitTypeConfig = (permitType) => {
  const configs = {
    ETCP: {
      title: 'Tree Cutting Permit',
      shortTitle: 'Tree Cutting',
      fields: [
        'specific_request',
        'cut_count',
        'species_name',
        'prune_count',
        'prune_species',
        'condition',
        'land_status',
        'dbh',
        'merchantable_height'
      ],
      requiresVolume: true
    },
    TP: {
      title: 'Tree Pruning Permit',
      shortTitle: 'Tree Pruning',
      fields: [
        'pruning_type',
        'tree_count',
        'species_name',
        'date_released',
        'date_implemented',
        'remarks',
        'replanting_count',
        'turnover_count',
        'planting_remarks'
      ],
      requiresVolume: false
    },
    RP: {
      title: 'Tree Retrieval Permit',
      shortTitle: 'Tree Retrieval',
      fields: [
        'retrieve_count',
        'species_name',
        'condition',
        'land_status',
        'dbh',
        'merchantable_height'
      ],
      requiresVolume: true
    }
  };
  
  return configs[permitType] || configs.ETCP;
};

export const getInitialPermitState = (permitType) => {
  const config = getPermitTypeConfig(permitType);
  const initialState = {};
  
  config.fields.forEach(field => {
    initialState[field] = '';
  });
  
  return initialState;
};

export const validatePermitData = (permitType, permitData, typeSpecificData) => {
  const errors = [];
  
  const requiredFields = ['control_no', 'series_no', 'ufmd_no', 'first_name', 'last_name', 'house_no', 'street', 'barangay'];
  requiredFields.forEach(field => {
    if (!permitData[field]) {
      errors.push(`${field.replace('_', ' ')} is required`);
    }
  });
  
  if (permitType === 'ETCP') {
    if (!typeSpecificData.specific_request) {
      errors.push('Specific request type is required');
    }
    if (typeSpecificData.specific_request?.includes('ETCP') && !typeSpecificData.cut_count) {
      errors.push('Cut count is required for ETCP');
    }
    if ((typeSpecificData.specific_request?.includes('PP') || typeSpecificData.specific_request === 'Prune') && !typeSpecificData.prune_count) {
      errors.push('Prune count is required for pruning');
    }
  }
  
  if (permitType === 'TP') {
    if (!typeSpecificData.pruning_type) {
      errors.push('Pruning type is required');
    }
    if (!typeSpecificData.tree_count || typeSpecificData.tree_count <= 0) {
      errors.push('Valid tree count is required');
    }
    if (!typeSpecificData.species_name) {
      errors.push('Species name is required');
    }
  }
  
  if (permitType === 'RP') {
    if (!typeSpecificData.retrieve_count || typeSpecificData.retrieve_count <= 0) {
      errors.push('Valid retrieve count is required');
    }
    if (!typeSpecificData.species_name) {
      errors.push('Species name is required');
    }
  }
  
  return errors;
};

export const formatPermitNumber = (prefix, number) => {
  if (!number) return '';
  return `${prefix}-${String(number).padStart(6, '0')}`;
};

export const getDocumentRequirements = (classification) => {
  const baseDocuments = [
    { type: 'request_letter', label: 'Request Letter', required: true },
    { type: 'ownership_evidence', label: 'Ownership Evidence', required: true },
    { type: 'barangay_cert', label: 'Barangay Certificate', required: true },
    { type: 'latest_photo', label: 'Latest Photo', required: true }
  ];
  
  if (classification === 'construction') {
    baseDocuments.push(
      { type: 'building_permit', label: 'Building Permit', required: true },
      { type: 'site_plan', label: 'Site Development Plan', required: true }
    );
  }
  
  return baseDocuments;
};

export const debounce = (func, wait) => {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
};
