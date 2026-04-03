---
trigger: always_on
---

# UFMD System Development Rules

## Project Overview
This is a full-stack Urban Forest Management Dashboard (UFMD) system built with React (frontend) and Django (backend). The system manages forestry data, user roles, and provides specialized dashboards for admin and forestry personnel.

## Architecture Rules

### Backend (Django)
- **Framework**: Django 4.2.7 with Django REST Framework 3.14.0
- **Database**: MySQL for production (db_ufmd), SQLite for development
- **Authentication**: JWT tokens via django-rest-framework-simplejwt 5.3.0
- **API Style**: RESTful APIs with JSON responses
- **CORS**: django-cors-headers for cross-origin requests
- **Custom User Model**: Email-based authentication with role-based access

### Frontend (React)
- **Framework**: React 19.2.4 with Vite 8.0.1 build tool
- **Routing**: React Router DOM 7.13.2 with protected routes
- **State Management**: React Context API for authentication
- **Authentication**: JWT-based with token storage in localStorage
- **HTTP Client**: Axios 1.14.0 for API communication
- **Styling**: TailwindCSS 4.2.2 with custom Montserrat font
- **UI Components**: Custom components with consistent forestry theme

## Code Organization Rules

### Backend Structure
```
backend/
├── authentication/           # User authentication and management
│   ├── models.py            # Custom User model with roles
│   ├── serializers.py      # DRF serializers for auth
│   ├── views.py            # Authentication endpoints
│   ├── urls.py             # Auth URL patterns
│   └── migrations/         # Database migrations
├── ufmd_backend/           # Django project settings
│   ├── settings.py         # Project configuration
│   ├── urls.py            # Main URL routing
│   └── wsgi.py/asgi.py    # Deployment gateways
└── manage.py              # Django management commands
```

### Frontend Structure
```
frontend/src/
├── components/            # React components
│   ├── layout/           # Layout components (Header, Sidebar, etc.)
│   ├── Login.jsx         # Authentication page
│   ├── Dashboard.jsx     # Main dashboard wrapper
│   ├── UserManagement.jsx # Admin user management
│   └── ProtectedRoute.jsx # Route protection
├── contexts/             # React contexts
│   └── AuthContext.jsx   # Authentication state management
├── App.jsx              # Main app component with routing
├── main.jsx             # Application entry point
└── index.css            # Global styles and CSS variables
```

## UI/UX Consistency Rules

### Color Scheme
- **Primary Green**: #16a34a (forestry theme)
- **Primary Hover**: #15803d
- **Secondary Gray**: #6b7280
- **Background**: #f9fafb
- **Surface**: #ffffff
- **Text**: #111827
- **Muted Text**: #6b6375
- **Border**: #e5e7eb

### Typography
- **Font Family**: Montserrat, system-ui, sans-serif
- **Headings**: Font weight 500, optimized letter spacing
- **Body Text**: 18px/145% line height, 0.18px letter spacing
- **Responsive**: 16px font size on screens ≤1024px

### Component Usage Rules

#### Layout Structure
- **Main Layout**: Header + Sidebar + MainBody + Footer
- **Header**: Fixed height with user info and logout
- **Sidebar**: 256px width, role-based navigation items
- **MainBody**: Flexible content area with scroll
- **Footer**: Fixed footer with system information

#### Navigation Patterns
- **Role-Based Navigation**: Different menus for admin vs forestry roles
- **Admin Menu**: Dashboard, User Management focus
- **Forestry Menu**: Dashboard, Field Data, Reports, Maps, Tasks access
- **Card-Based Navigation**: Interactive cards for main features
- **Consistent Icons**: Use SVG icons instead of emojis for professional appearance
- **Working Navigation**: All sidebar items must have functional navigation paths

#### Authentication Flow
- **Login Page**: Full-screen centered form
- **Protected Routes**: Wrap with ProtectedRoute component
- **Token Management**: Store in localStorage with proper validation
- **Auto-Logout**: Clear tokens on 401 responses
- **User Context**: Global authentication state via AuthContext

#### Form Patterns
- **Controlled Components**: Use useState for form state
- **Validation**: Client-side validation with error display
- **Consistent Styling**: Gray borders, rounded corners (0.375rem)
- **Responsive Design**: Mobile-first approach
- **Loading States**: Show loading indicators during API calls

#### Button Styling
- **Primary Action**: Green background (#16a34a) with hover effects
- **Consistent Sizing**: Standard padding and font weights
- **Hover Effects**: Transform and shadow transitions
- **Disabled States**: Proper disabled styling for forms

#### Card Components
- **Dashboard Cards**: White background, rounded corners (12px)
- **Shadow Effects**: Consistent shadow with hover enhancement
- **Interactive**: Hover transform (-translate-y-1) and shadow transitions
- **Grid Layout**: Responsive grid with consistent gaps

### Layout Rules
- **Full Height Layout**: h-screen with flex column structure
- **Overflow Control**: Proper overflow handling for scrollable areas
- **Responsive Grid**: 1-4 column grid based on screen size
- **Consistent Spacing**: Use rem units for spacing
- **Smooth Transitions**: All interactive elements have transitions

## Data Model Rules

### User Model Structure
```python
class User(AbstractUser):
    USER_ROLES = (
        ('admin', 'Admin'),
        ('forestry', 'Forestry'),
    )
    
    email = models.EmailField(unique=True)  # Login field
    username = None  # Removed
    middle_name = models.CharField(max_length=50, blank=True, null=True)
    role = models.CharField(max_length=20, choices=USER_ROLES, default='forestry')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    USERNAME_FIELD = 'email'
    REQUIRED_FIELDS = ['first_name', 'last_name']
```

### Role-Based Access Rules
- **Admin Role**: Full system access, user management
- **Forestry Role**: Field data, reports, maps, tasks access
- **Authentication**: Email-based login with JWT tokens
- **Authorization**: Role-based UI rendering and API access

## API Development Rules

### Authentication Endpoints
```
POST   /api/auth/login/          # User login
POST   /api/auth/register/       # User registration
POST   /api/auth/logout/         # User logout
GET    /api/auth/profile/        # Get user profile
GET    /api/auth/users/          # List all users (admin only)
POST   /api/auth/users/          # Create user (admin only)
PUT    /api/auth/users/<id>/     # Update user (admin only)
DELETE /api/auth/users/<id>/     # Delete user (admin only)
```

### Response Format
- **Success**: HTTP 200/201 with JSON data
- **Errors**: HTTP 400/401/404/500 with error details
- **Authentication**: HTTP 401 for unauthorized access
- **Validation**: HTTP 400 with field-specific errors

### JWT Token Management
- **Access Token**: 60 minutes lifetime
- **Refresh Token**: 24 hours lifetime
- **Token Rotation**: Enabled for security
- **Storage**: localStorage with proper validation

### Frontend API Integration
- **Axios Configuration**: Global headers for authentication
- **Error Handling**: Try-catch with user-friendly messages
- **Token Refresh**: Automatic token refresh on expiry
- **Base URL**: http://localhost:8000 for development

## Security Rules

### Authentication Security
- **JWT Tokens**: Secure token-based authentication
- **Password Validation**: Django's built-in validators
- **Token Storage**: localStorage with validation checks
- **Auto-Logout**: Clear tokens on authentication errors
- **CORS Configuration**: Proper cross-origin settings

### Data Validation
- **Input Sanitization**: Validate all user inputs
- **SQL Injection**: Use Django ORM for database queries
- **XSS Prevention**: Proper data escaping in React
- **CSRF Protection**: Enable Django CSRF protection

### API Security
- **Permission Classes**: IsAuthenticated for all endpoints
- **Role-Based Access**: Admin-only endpoints for user management
- **Rate Limiting**: Implement for sensitive operations
- **Input Validation**: Server-side validation required

## Frontend Development Rules

### Component Patterns
- **Functional Components**: Use function components with hooks
- **Props Destructuring**: Destructure props for cleaner code
- **Custom Hooks**: Extract reusable logic into custom hooks
- **Context API**: Use for global state management
- **Error Boundaries**: Implement error handling for robust UX

### State Management
- **Local State**: useState for component-specific state
- **Side Effects**: useEffect for API calls and subscriptions
- **Global State**: Use Context for authentication
- **Form State**: Controlled components with validation

### Routing Rules
- **Protected Routes**: Wrap with ProtectedRoute component
- **Navigation**: Use React Router for SPA navigation
- **Route Guards**: Implement role-based access control
- **Default Routes**: Redirect to dashboard from root

### Performance Rules
- **Code Splitting**: Lazy load route components
- **Bundle Optimization**: Keep bundle size optimized
- **Image Optimization**: Compress and optimize images
- **React Optimization**: Use proper dependency arrays

## Testing Rules

### Backend Testing
- **Unit Tests**: Test model methods and serializers
- **API Tests**: Test all endpoints with various scenarios
- **Integration Tests**: Test complete authentication flows
- **Test Coverage**: Minimum 80% coverage

### Frontend Testing
- **Component Tests**: Test component rendering and interactions
- **Integration Tests**: Test user workflows
- **E2E Tests**: Test critical user journeys
- **Accessibility**: Test for WCAG compliance

## Code Quality Rules

### Python Code Style
- **PEP 8**: Follow Python style guidelines
- **Docstrings**: Add docstrings for all functions and classes
- **Type Hints**: Use Python type hints
- **Import Organization**: Proper import ordering

### JavaScript Code Style
- **ESLint**: Use ESLint for code quality
- **Prettier**: Use Prettier for code formatting
- **React Best Practices**: Follow React best practices
- **Component Naming**: PascalCase for components

## File Naming Rules

### Backend
- **Models**: PascalCase (e.g., `User`)
- **Views**: snake_case (e.g., `views.py`)
- **Serializers**: PascalCase with "Serializer" suffix
- **URLs**: snake_case (e.g., `urls.py`)

### Frontend
- **Components**: PascalCase (e.g., `UserManagement.jsx`)
- **Contexts**: PascalCase (e.g., `AuthContext.jsx`)
- **Utilities**: camelCase (e.g., `authUtils.js`)
- **Hooks**: camelCase with "use" prefix

## Database Rules

### Migration Management
- **Atomic Migrations**: Each migration should be atomic
- **Data Integrity**: Use constraints and validation
- **Backup Strategy**: Backup before major migrations
- **Rollback Plan**: Have rollback strategy for each migration

### Data Consistency
- **Foreign Keys**: Use proper FK relationships
- **Constraints**: Add database constraints
- **Indexes**: Add indexes for performance
- **Data Types**: Use appropriate data types

## Error Handling Rules

### Backend Error Handling
- **Exception Handling**: Use try-catch blocks
- **HTTP Status Codes**: Use appropriate status codes
- **Error Messages**: User-friendly error messages
- **Logging**: Log errors for debugging

### Frontend Error Handling
- **Error Boundaries**: Catch React errors
- **API Errors**: Display user-friendly messages
- **Network Errors**: Handle network issues gracefully
- **Loading States**: Show loading indicators

## Accessibility Rules

### WCAG Compliance
- **Semantic HTML**: Use proper HTML5 semantic elements
- **ARIA Labels**: Add ARIA labels for screen readers
- **Keyboard Navigation**: Ensure keyboard accessibility
- **Color Contrast**: Maintain sufficient color contrast

### Responsive Design
- **Mobile First**: Design for mobile first
- **Breakpoints**: Use consistent breakpoints (1024px)
- **Touch Targets**: Ensure adequate touch target sizes
- **Viewport Meta**: Use proper viewport meta tag

## Deployment Rules

### Environment Configuration
- **Environment Variables**: Use .env files for configuration
- **Database Settings**: Separate dev/prod configurations
- **Static Files**: Configure static file serving
- **Security Settings**: Production security configurations

### Version Control
- **Git Flow**: Use feature branches for development
- **Commit Messages**: Conventional commit format
- **Code Reviews**: Required for all changes
- **Deployment**: CI/CD pipeline for automated deployment

## Documentation Rules

### Code Documentation
- **Docstrings**: Add docstrings for all functions and classes
- **Comments**: Explain complex business logic
- **Type Hints**: Use Python type hints
- **JSDoc**: Document JavaScript functions

### API Documentation
- **OpenAPI/Swagger**: Generate API documentation
- **Endpoint Descriptions**: Clear description of each endpoint
- **Request/Response Examples**: Provide examples
- **Error Codes**: Document all possible error responses

## Monitoring Rules

### Application Monitoring
- **Error Tracking**: Use error tracking services
- **Performance Monitoring**: Monitor application performance
- **User Analytics**: Track user interactions
- **Health Checks**: Implement health check endpoints

### Logging
- **Structured Logging**: Use structured logging
- **Log Levels**: Use appropriate log levels
- **Log Rotation**: Implement log rotation
- **Security Logs**: Log security events

## Maintenance Rules

### Regular Maintenance
- **Dependencies**: Keep dependencies updated
- **Security Patches**: Apply security patches promptly
- **Database Maintenance**: Regular database maintenance
- **Performance Tuning**: Regular performance optimization

### Backup Strategy
- **Database Backups**: Regular database backups
- **File Backups**: Backup static files and media
- **Recovery Testing**: Test backup recovery procedures
- **Documentation**: Document backup procedures

---

## Quick Reference

### Common Patterns
```jsx
// Authentication context usage
const { user, login, logout, isAuthenticated } = useAuth();

// Protected route pattern
<Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />

// Role-based rendering
const menuItems = user?.role === 'admin' ? adminMenuItems : forestryMenuItems;

// API call with error handling
try {
  const response = await axios.get('/api/auth/users/');
  setUsers(response.data);
} catch (error) {
  console.error('Error fetching users:', error);
} finally {
  setLoading(false);
}
```

### Backend Patterns
```python
# Custom user model pattern
class User(AbstractUser):
    email = models.EmailField(unique=True)
    USERNAME_FIELD = 'email'

# API view pattern
@api_view(['GET'])
@permission_classes([IsAuthenticated])
def endpoint_name(request):
    # Handle request
    pass

# Serializer pattern
class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['email', 'first_name', 'last_name', 'role']
```

### Styling Patterns
```jsx
// Card component pattern
<div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
  <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
  <p className="text-gray-600 mb-4">{description}</p>
  <button className="w-full bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded-lg">
    {action}
  </button>
</div>

// Form input pattern
<input
  type="email"
  value={formData.email}
  onChange={(e) => setFormData({...formData, email: e.target.value})}
  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
  placeholder="Email address"
/>
```

These rules ensure consistency, maintainability, and quality across the entire UFMD system.
