# UFMD Component Library - Professional Government Environmental Theme

**Urban Forest Management Dashboard - Complete UI/UX Component Documentation**

---

## Design System Overview

### Typography
- **Primary Font**: Montserrat
- **Fallback**: system-ui, -apple-system, Segoe UI, Roboto, sans-serif
- **Monospace**: Roboto Mono

### Color Palette

**Environmental Greens (Primary Brand)**
```css
Emerald 900: #064e3b  /* Header background, dark elements */
Emerald 800: #065f46  /* Primary buttons, borders, accents */
Emerald 700: #047857  /* Hover states, secondary accents */
Emerald 600: #059669  /* Lighter accents */
Emerald 100: #d1fae5  /* Light backgrounds */
Emerald 50:  #ecfdf5  /* Very light backgrounds */
```

**Neutral Grays (Professional)**
```css
Slate 900: #0f172a   /* Darkest text */
Slate 800: #1e293b   /* Headers, footer, sidebar active */
Slate 700: #334155   /* Body text, borders */
Slate 600: #475569   /* Secondary text */
Slate 400: #94a3b8   /* Disabled, borders */
Slate 300: #cbd5e1   /* Light borders */
Slate 200: #e2e8f0   /* Dividers */
Slate 100: #f1f5f9   /* Light backgrounds */
Slate 50:  #f8fafc   /* Lightest backgrounds */
```

**Status Colors**
```css
Success:  Emerald 800 (#065f46)
Warning:  Amber 700 (#b45309)
Error:    Red 800 (#991b1b)
Info:     Slate 700 (#334155)
```

---

## Layout Components

### 1. Header Component

**Location**: `components/layout/Header.jsx`

**Features:**
- Deep green background (Emerald 900)
- Official logo with border frame
- User information display with role badge
- Dropdown menu for profile/logout
- 4px emerald border bottom for authority

**Usage:**
```jsx
<Header onLogout={handleLogout} />
```

**Styling:**
```css
className="bg-emerald-900 shadow-2xl sticky top-0 z-50 border-b-4 border-emerald-800"
```

---

### 2. Sidebar Component

**Location**: `components/layout/Sidebar.jsx`

**Features:**
- Collapsible permit menu structure
- Role-based menu items (Admin vs Forestry)
- Deep green hover states
- Left border accent on hover
- Professional uppercase labels

**Usage:**
```jsx
<Sidebar className="h-full" onNavigate={handleNavigation} />
```

**Menu Item Styling:**
```css
/* Regular Menu Item */
className="w-full text-left px-4 py-3.5 hover:bg-emerald-800 
  transition-all duration-200 flex items-center gap-3 
  text-slate-800 hover:text-white font-bold uppercase 
  tracking-wide text-sm border-l-4 border-transparent 
  hover:border-emerald-600"

/* Sub-Menu Item */
className="w-full text-left px-6 py-2.5 hover:bg-emerald-700 
  transition-all duration-200 flex items-center gap-3 
  text-slate-700 hover:text-white font-semibold text-sm 
  tracking-wide"
```

---

### 3. Footer Component

**Location**: `components/layout/Footer.jsx`

**Features:**
- Dark slate background with emerald top border
- Copyright and organization information
- Responsive layout
- Professional government branding

**Styling:**
```css
className="bg-slate-800 border-t-4 border-emerald-800 shadow-2xl py-4"
```

---

### 4. MainBody/Dashboard Component

**Location**: `components/layout/MainBody.jsx`

**Features:**
- Statistics cards grid
- Quick action buttons
- Recent activity section
- Professional page header with emerald accent

**Layout Structure:**
```jsx
<div className="flex-1 overflow-auto bg-slate-100">
  {/* Page Header */}
  <div className="bg-white border-b-4 border-emerald-800 shadow-lg p-8">
    <h2>Welcome to Dashboard</h2>
  </div>
  
  {/* Content */}
  <div className="p-8">
    {/* Statistics Grid */}
    {/* Quick Actions */}
    {/* Recent Activity */}
  </div>
</div>
```

---

## Reusable UI Components

### 5. DashboardCard Component

**Location**: `components/common/DashboardCard.jsx`

**Purpose**: Display key metrics and statistics

**Props:**
```typescript
{
  title: string,        // Card title (uppercase)
  value: string|number, // Main value to display
  icon: ReactNode,      // SVG icon
  trend: 'up'|'down',   // Optional trend indicator
  trendValue: string,   // Optional trend text
  color: 'emerald'|'amber'|'red'|'slate',
  onClick: function     // Optional click handler
}
```

**Example:**
```jsx
<DashboardCard
  title="Total Permits"
  value="1,234"
  trend="up"
  trendValue="+12% this month"
  color="emerald"
  icon={<svg>...</svg>}
/>
```

**Styling Features:**
- Color-coded backgrounds and borders
- Left border accent (4px)
- Large value display (4xl font)
- Hover animation (translateY)
- Shadow elevation

---

### 6. TextInput Component

**Location**: `components/common/TextInput.jsx`

**Purpose**: Standardized text input with validation

**Props:**
```typescript
{
  label: string,
  name: string,
  value: string,
  onChange: function,
  type: 'text'|'email'|'password'|'number',
  placeholder: string,
  required: boolean,
  error: string,
  helpText: string,
  icon: ReactNode,
  disabled: boolean
}
```

**Example:**
```jsx
<TextInput
  label="Email Address"
  name="email"
  value={email}
  onChange={handleChange}
  type="email"
  required
  icon={<svg>...</svg>}
  helpText="Enter your official email"
  error={errors.email}
/>
```

**Features:**
- Bold uppercase labels
- Icon support (left-aligned)
- Focus states with emerald ring
- Error display with left border
- Help text with info icon

---

### 7. SelectInput Component

**Location**: `components/common/SelectInput.jsx`

**Purpose**: Standardized dropdown select

**Props:**
```typescript
{
  label: string,
  name: string,
  value: string,
  onChange: function,
  options: Array<{value: string, label: string}>,
  placeholder: string,
  required: boolean,
  error: string,
  helpText: string,
  disabled: boolean
}
```

**Example:**
```jsx
<SelectInput
  label="Permit Type"
  name="permitType"
  value={permitType}
  onChange={handleChange}
  options={[
    { value: 'ETCP', label: 'Tree Cutting' },
    { value: 'TP', label: 'Tree Pruning' },
    { value: 'RP', label: 'Tree Retrieval' }
  ]}
  required
  error={errors.permitType}
/>
```

---

### 8. GovernmentInput Component

**Location**: `components/common/GovernmentInput.jsx`

**Purpose**: Official control/series number input

**Features:**
- Auto-uppercase transformation
- Monospaced font (Roboto Mono)
- Wide letter spacing (0.15em)
- Prefix/suffix badges
- 3px borders for authority
- Validation checkmark when valid

**Example:**
```jsx
<GovernmentInput
  label="CEPMO Control Number"
  value={controlNo}
  onChange={setControlNo}
  placeholder="ENTER CONTROL NUMBER"
  required
  prefix="CEPMO"
  suffix="2026"
  helpText="Format: CEPMO-XXXXXX-2026"
/>
```

---

### 9. Modal Component

**Location**: `components/common/Modal.jsx`

**Purpose**: Centered modal with scroll-lock

**Features:**
- Solid overlay (bg-slate-900/80)
- Perfect viewport centering
- Strict scroll-lock on body
- Color-coded headers (success, error, warning)
- 4px top border accent

**Example:**
```jsx
<Modal 
  isOpen={showModal} 
  onClose={() => setShowModal(false)}
  title="Success"
  type="success"
  size="sm"
>
  <p>Operation completed successfully</p>
  <button onClick={close}>Close</button>
</Modal>
```

**Types:**
- `success`: Emerald 900 header
- `error`: Red 900 header
- `warning`: Amber 900 header
- `default`: Slate 800 header

---

### 10. ConfirmDialog Component

**Location**: `components/common/ConfirmDialog.jsx`

**Purpose**: Confirmation dialog using Modal

**Example:**
```jsx
<ConfirmDialog
  isOpen={showConfirm}
  onClose={() => setShowConfirm(false)}
  onConfirm={handleDelete}
  title="Delete Permit"
  message="Are you sure? This action cannot be undone."
  confirmText="Delete"
  cancelText="Cancel"
  type="warning"
/>
```

---

### 11. Loader Component

**Location**: `components/common/Loader.jsx`

**Purpose**: Environment-themed loading indicator

**Features:**
- Deep forest green spinner (#065f46)
- Environmental leaf icon center
- Square pulse dots (not circles)
- Full-screen overlay option
- Professional uppercase message

**Example:**
```jsx
{loading && <Loader fullScreen message="Loading permits..." />}
```

---

### 12. PermitTypeHeader Component

**Location**: `components/common/PermitTypeHeader.jsx`

**Purpose**: Form header with permit type identification

**Features:**
- Color-coded by permit type
- Icon badge
- Mode indicators (Create/Edit)
- Step counter

**Example:**
```jsx
<PermitTypeHeader 
  permitType="ETCP" 
  mode="create" 
  step={1} 
/>
```

---

## Page Components

### 13. Login Page

**Location**: `components/Login.jsx`

**Features:**
- Centered login card
- Logo with border frame
- Professional input fields
- Environment-themed loader
- Scroll-locked viewport

**Key Styling:**
```css
/* Container */
className="min-h-screen flex items-center justify-center 
  bg-slate-100 overflow-hidden"

/* Card */
className="bg-white shadow-2xl border-t-8 border-emerald-800"

/* Button */
className="bg-emerald-800 hover:bg-emerald-900 text-white 
  py-4 px-6 font-bold uppercase tracking-wider"
```

---

### 14. PermitTable Component

**Location**: `components/PermitTable.jsx`

**Features:**
- Dark slate header (Slate 800)
- Debounced search (300ms)
- Color-coded status badges
- Left border on hover
- Modal confirmations
- Professional loader

**Key Elements:**
```css
/* Table Header */
className="bg-slate-800 text-white"

/* Header Cell */
className="px-6 py-4 text-left text-xs font-bold 
  uppercase tracking-widest"

/* Row Hover */
className="hover:bg-emerald-50 transition-colors 
  border-l-4 border-transparent hover:border-emerald-700"

/* Status Badge */
className="px-3 py-1.5 text-xs font-bold uppercase 
  tracking-wider bg-emerald-800 text-white"
```

---

## Button Styles

### Primary Action Button
```css
className="bg-emerald-800 hover:bg-emerald-900 text-white 
  px-6 py-3 font-bold uppercase tracking-wider 
  transition-all shadow-lg border-2 border-emerald-700"
```

### Secondary Button
```css
className="bg-slate-700 hover:bg-slate-800 text-white 
  px-6 py-3 font-bold uppercase tracking-wider 
  transition-all shadow-lg border-2 border-slate-600"
```

### Danger Button
```css
className="bg-red-800 hover:bg-red-900 text-white 
  px-6 py-3 font-bold uppercase tracking-wider 
  transition-all shadow-lg border-2 border-red-700"
```

---

## Form Patterns

### Standard Form Layout
```jsx
<form onSubmit={handleSubmit} className="space-y-6">
  <TextInput label="Field 1" {...props} />
  <SelectInput label="Field 2" {...props} />
  <GovernmentInput label="Official Number" {...props} />
  
  <div className="flex justify-between mt-8">
    <button className="secondary-button">Cancel</button>
    <button className="primary-button">Submit</button>
  </div>
</form>
```

### Multi-Column Grid
```jsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
  <TextInput {...props} />
  <TextInput {...props} />
</div>
```

---

## Best Practices

### 1. Componentization
✅ Extract repetitive UI into reusable components  
✅ Use props for configuration  
✅ Maintain single responsibility  

### 2. Styling Consistency
✅ Use deep greens (Emerald 800-900) for primary actions  
✅ Use slate grays for neutral elements  
✅ Always uppercase labels for official feel  
✅ Use 2-4px borders for authority  

### 3. Accessibility
✅ Include proper ARIA labels  
✅ Ensure keyboard navigation  
✅ High contrast text (WCAG AA minimum)  
✅ Focus states with 4px ring  

### 4. Performance
✅ Debounce search inputs (300ms)  
✅ Lazy load images  
✅ Memoize expensive calculations  

### 5. User Experience
✅ Scroll-lock modals  
✅ Loading indicators for async operations  
✅ Clear error messages  
✅ Professional confirmation dialogs  

---

## Common Patterns

### Card Container
```css
className="bg-white shadow-lg border-t-4 border-emerald-800 p-6"
```

### Section Header
```css
className="text-xl font-bold text-slate-900 uppercase 
  tracking-wider mb-6"
```

### Input Focus State
```css
focus:outline-none focus:ring-4 focus:ring-emerald-900/20 
  focus:border-emerald-800
```

### Error Border
```css
className="border-l-4 border-red-700 bg-red-100 px-4 py-3"
```

---

## File Structure

```
frontend/src/
├── components/
│   ├── common/               # Reusable components
│   │   ├── Modal.jsx
│   │   ├── ConfirmDialog.jsx
│   │   ├── Loader.jsx
│   │   ├── GovernmentInput.jsx
│   │   ├── TextInput.jsx
│   │   ├── SelectInput.jsx
│   │   ├── DashboardCard.jsx
│   │   └── PermitTypeHeader.jsx
│   ├── layout/               # Layout components
│   │   ├── Header.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Footer.jsx
│   │   └── MainBody.jsx
│   ├── improved/             # Enhanced components
│   │   └── ImprovedPermitTable.jsx
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   ├── PermitTable.jsx
│   └── PermitForm.jsx
├── utils/
│   └── permitUtils.js        # Utility functions
└── index.css                 # Global styles
```

---

This component library ensures a **professional, cohesive, and accessible** government environmental system interface across the entire UFMD application.
