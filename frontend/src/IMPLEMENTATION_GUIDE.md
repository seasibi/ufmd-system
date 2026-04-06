# UFMD Permit System - Implementation Guide

## Overview
This guide explains how to integrate the improved components and utilities into your permit management system.

## New Components Created

### 1. Modal System (`/components/common/Modal.jsx`)
**Features:**
- ✅ Perfect centering with flexbox
- ✅ Background scroll-locking with proper cleanup
- ✅ Backdrop blur effect
- ✅ Multiple types: success, error, warning, default
- ✅ Responsive sizing (sm, md, lg, xl)
- ✅ Keyboard & click-outside support

**Usage:**
```jsx
import Modal from './components/common/Modal';

<Modal 
  isOpen={isOpen} 
  onClose={() => setIsOpen(false)} 
  title="Success" 
  type="success"
  size="md"
>
  <p>Your permit has been submitted!</p>
</Modal>
```

### 2. Confirm Dialog (`/components/common/ConfirmDialog.jsx`)
**Features:**
- ✅ Replaces `window.confirm()`
- ✅ Professional modal-based confirmation
- ✅ Customizable buttons and messages

**Usage:**
```jsx
import ConfirmDialog from './components/common/ConfirmDialog';

<ConfirmDialog
  isOpen={showDialog}
  onClose={() => setShowDialog(false)}
  onConfirm={handleDelete}
  title="Delete Permit"
  message="Are you sure you want to delete this permit?"
  confirmText="Delete"
  cancelText="Cancel"
  type="warning"
/>
```

### 3. Professional Loader (`/components/common/Loader.jsx`)
**Features:**
- ✅ Environment-themed spinner with tree/forestry motif
- ✅ Animated dots below message
- ✅ Full-screen overlay option
- ✅ Multiple sizes (sm, md, lg, xl)

**Usage:**
```jsx
import Loader from './components/common/Loader';

// Full screen loading
<Loader fullScreen message="Loading permits..." />

// Inline loading
<Loader size="md" message="Processing..." />
```

### 4. Government Input Component (`/components/common/GovernmentInput.jsx`)
**Features:**
- ✅ Professional government-office aesthetic
- ✅ Automatic uppercase transformation
- ✅ Monospaced font with letter spacing
- ✅ Pattern validation support
- ✅ Prefix support for formatted numbers
- ✅ Error state handling
- ✅ Visual focus indicators

**Usage:**
```jsx
import GovernmentInput from './components/common/GovernmentInput';

<GovernmentInput
  label="CEPMO Control Number"
  value={controlNo}
  onChange={setControlNo}
  placeholder="ENTER CONTROL NUMBER"
  required
  prefix="CEPMO"
  maxLength={10}
  pattern="^[A-Z0-9-]*$"
  helpText="Format: CEPMO-XXXXXX"
  error={errors.control_no}
/>
```

### 5. Permit Page Wrapper (`/components/common/PermitPageWrapper.jsx`)
**Features:**
- ✅ Eliminates code duplication
- ✅ Single source of truth for layout
- ✅ Reduces bundle size

**Usage:**
```jsx
import PermitPageWrapper from './components/common/PermitPageWrapper';
import PermitForm from './PermitForm';

const TreeCuttingPermitFormPage = () => (
  <PermitPageWrapper>
    <PermitForm permitType="ETCP" />
  </PermitPageWrapper>
);
```

## Utility Functions (`/utils/permitUtils.js`)

### Available Functions:

#### 1. `calculateVolume(dbh, merchantableHeight)`
Calculates tree volume using the standard forestry formula.

```jsx
import { calculateVolume } from '../utils/permitUtils';

const volume = calculateVolume(50, 10); // Returns: 1.2773
```

#### 2. `getPermitTypeConfig(permitType)`
Returns configuration for each permit type including fields and requirements.

```jsx
import { getPermitTypeConfig } from '../utils/permitUtils';

const config = getPermitTypeConfig('ETCP');
// Returns: { title, shortTitle, fields, requiresVolume }
```

#### 3. `getInitialPermitState(permitType)`
Generates initial state object for type-specific form fields.

```jsx
import { getInitialPermitState } from '../utils/permitUtils';

const [typeData, setTypeData] = useState(getInitialPermitState('TP'));
```

#### 4. `validatePermitData(permitType, permitData, typeSpecificData)`
Validates all required fields and returns array of error messages.

```jsx
import { validatePermitData } from '../utils/permitUtils';

const errors = validatePermitData('ETCP', permitData, treeCuttingData);
if (errors.length > 0) {
  console.log('Validation errors:', errors);
}
```

#### 5. `getDocumentRequirements(classification)`
Returns array of required documents based on classification.

```jsx
import { getDocumentRequirements } from '../utils/permitUtils';

const docs = getDocumentRequirements('construction');
// Returns array of required document objects
```

#### 6. `debounce(func, wait)`
Debounces function calls for search inputs.

```jsx
import { debounce } from '../utils/permitUtils';

const debouncedSearch = debounce((value) => {
  performSearch(value);
}, 300);
```

## Custom Hook (`/components/hooks/usePermitForm.js`)

### Features:
- ✅ Centralized state management
- ✅ Automatic volume calculation
- ✅ Memory leak prevention (URL.revokeObjectURL)
- ✅ Memoized update functions

**Usage:**
```jsx
import { usePermitForm } from './hooks/usePermitForm';

const PermitForm = ({ permitType }) => {
  const {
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
  } = usePermitForm(permitType);
  
  // Use the state and functions...
};
```

## Implementation Steps

### Step 1: Replace Page Wrappers
Replace all three permit page components with the wrapper:

```jsx
// OLD: TreeCuttingPermitFormPage.jsx (37 lines of duplicate code)
// NEW: 
import PermitPageWrapper from './common/PermitPageWrapper';
import PermitForm from './PermitForm';

const TreeCuttingPermitFormPage = () => (
  <PermitPageWrapper>
    <PermitForm permitType="ETCP" />
  </PermitPageWrapper>
);

export default TreeCuttingPermitFormPage;
```

Do the same for TreePruningPermitFormPage and TreeRetrievalPermitFormPage.

### Step 2: Update PermitTable to Use Modals
Replace the existing PermitTable.jsx with ImprovedPermitTable.jsx:

```jsx
// In your route file:
import ImprovedPermitTable from './components/improved/ImprovedPermitTable';

// Replace:
<PermitTable permitType="ETCP" />
// With:
<ImprovedPermitTable permitType="ETCP" />
```

### Step 3: Integrate GovernmentInput into PermitForm
Replace the Control Number, Series Number, and UFMD Number inputs:

```jsx
// OLD:
<input
  type="text"
  value={permitData.control_no}
  onChange={(e) => setPermitData({...permitData, control_no: e.target.value})}
  className="w-full px-3 py-2 border..."
/>

// NEW:
<GovernmentInput
  label="CEPMO Control Number"
  value={permitData.control_no}
  onChange={(value) => updatePermitData({ control_no: value })}
  placeholder="ENTER CONTROL NUMBER"
  required
  prefix="CEPMO"
  helpText="Manually enter the control number"
/>
```

### Step 4: Fix Document Upload Logic
Replace the broken document upload handler:

```jsx
// OLD (BROKEN):
const handleFileUpload = (e) => {
  const files = Array.from(e.target.files);
  const newDocuments = [...documents];
  
  files.forEach((file, index) => {
    const documentType = e.target.getAttribute(`data-document-type-${index}`); // BROKEN
    newDocuments.push({
      file,
      document_type: documentType,
      preview: URL.createObjectURL(file),
      name: file.name
    });
  });
  
  setDocuments(newDocuments);
};

// NEW (FIXED):
const handleFileUpload = (e, documentType) => {
  const file = e.target.files[0];
  if (file) {
    addDocument(file, documentType);
  }
};

// Update the input element:
<input
  type="file"
  onChange={(e) => handleFileUpload(e, doc.type)}
  className="w-full px-3 py-2 border border-gray-300 rounded-md"
  accept=".pdf,.jpg,.jpeg,.png"
  required={doc.required}
/>
```

### Step 5: Replace Loading Spinner
Replace the broken SVG spinner in PermitTable:

```jsx
// OLD (BROKEN SVG):
if (loading) {
  return (
    <div className="flex justify-center items-center h-64">
      <svg className="animate-spin h-8 w-8">...</svg>
    </div>
  );
}

// NEW:
if (loading) {
  return <Loader fullScreen message="Loading permits..." />;
}
```

### Step 6: Integrate usePermitForm Hook
Refactor PermitForm.jsx to use the custom hook:

```jsx
import { usePermitForm } from './hooks/usePermitForm';

const PermitForm = ({ permitType, permitId = null, onSuccess, onCancel }) => {
  const {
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
  } = usePermitForm(permitType);
  
  // Remove all individual useState declarations
  // Use update functions instead of setters
};
```

## Performance Optimizations

### 1. Add Debounced Search
```jsx
import { debounce } from '../utils/permitUtils';

const debouncedSearch = useCallback(
  debounce((value) => {
    setSearchTerm(value);
  }, 300),
  []
);

<input onChange={(e) => debouncedSearch(e.target.value)} />
```

### 2. Memoize Filter Operations
```jsx
const filteredPermits = useMemo(() => {
  return permits.filter(permit => {
    // Filter logic
  });
}, [permits, searchTerm, statusFilter]);
```

### 3. Lazy Load Route Components
```jsx
// In App.jsx or routing file:
import { lazy, Suspense } from 'react';
import Loader from './components/common/Loader';

const TreeCuttingPermitsPage = lazy(() => import('./components/TreeCuttingPermitsPage'));

<Suspense fallback={<Loader fullScreen message="Loading page..." />}>
  <TreeCuttingPermitsPage />
</Suspense>
```

## File Structure After Implementation

```
frontend/src/
├── components/
│   ├── common/
│   │   ├── Modal.jsx ✅ NEW
│   │   ├── ConfirmDialog.jsx ✅ NEW
│   │   ├── Loader.jsx ✅ NEW
│   │   ├── GovernmentInput.jsx ✅ NEW
│   │   └── PermitPageWrapper.jsx ✅ NEW
│   ├── hooks/
│   │   └── usePermitForm.js ✅ NEW
│   ├── improved/
│   │   └── ImprovedPermitTable.jsx ✅ NEW (reference implementation)
│   ├── PermitForm.jsx (update this)
│   ├── PermitTable.jsx (update this)
│   ├── TreeCuttingPermitFormPage.jsx (simplify)
│   ├── TreePruningPermitFormPage.jsx (simplify)
│   └── TreeRetrievalPermitFormPage.jsx (simplify)
├── utils/
│   └── permitUtils.js ✅ NEW
└── IMPLEMENTATION_GUIDE.md ✅ THIS FILE
```

## Testing Checklist

- [ ] Modal opens centered and locks background scroll
- [ ] Modal closes properly and unlocks scroll
- [ ] Delete confirmation uses ConfirmDialog instead of window.confirm
- [ ] Success/error modals show appropriate messages
- [ ] Loader displays with environment theme
- [ ] Government inputs auto-uppercase and validate
- [ ] Series/Control numbers are manually typable
- [ ] Document uploads work correctly
- [ ] Volume calculation updates automatically
- [ ] Search is debounced (no lag)
- [ ] No memory leaks from blob URLs
- [ ] All three permit types work correctly
- [ ] Page wrappers eliminated duplication

## Breaking Changes & Migration Notes

1. **PermitTable** - If you're using the old PermitTable, you'll need to update modal logic
2. **Document Upload** - The file upload API has changed from batch to individual
3. **State Management** - If extending PermitForm, use the hook instead of direct useState

## Support & Questions

Refer to individual component files for detailed prop documentation and examples.
