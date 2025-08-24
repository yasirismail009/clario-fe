# Authentication System Documentation

## Overview

This authentication system provides a complete solution for user authentication, including login, signup, token refresh, and protected routes. It's built using Redux Toolkit for state management and includes automatic token refresh functionality.

## Features

- ✅ **User Registration** - Complete signup flow with validation
- ✅ **User Login** - Secure authentication with JWT tokens
- ✅ **Token Refresh** - Automatic token refresh on 401 errors
- ✅ **Protected Routes** - Route protection based on authentication status
- ✅ **Persistent Authentication** - Tokens stored in localStorage
- ✅ **User Profile Management** - Get and update user profile
- ✅ **Password Management** - Change password functionality
- ✅ **Logout** - Secure logout with token invalidation
- ✅ **Error Handling** - Comprehensive error handling and user feedback

## API Endpoints

The system integrates with the following backend endpoints:

- `POST /api/user/login/` - User login
- `POST /api/user/signup/` - User registration
- `POST /api/user/refresh/` - Refresh access token
- `GET /api/user/profile/` - Get user profile
- `PUT /api/user/profile/` - Update user profile
- `POST /api/user/change-password/` - Change password
- `POST /api/user/logout/` - User logout (optional)

## File Structure

```
src/
├── store/
│   ├── slices/
│   │   └── authSlice.js          # Authentication Redux slice
│   └── index.js                   # Store configuration
├── hooks/
│   └── useAuth.js                 # Authentication custom hook
├── components/
│   └── auth/
│       ├── SignIn.jsx             # Login component
│       ├── SignUp.jsx             # Registration component
│       ├── ForgotPassword.jsx     # Password reset component
│       └── ProtectedRoute.jsx     # Route protection component
└── App.jsx                        # Main app with route protection
```

## Core Components

### 1. Auth Slice (`src/store/slices/authSlice.js`)

The main Redux slice that handles all authentication state and actions.

**Key Features:**
- Automatic token refresh on 401 errors
- Persistent authentication state
- Comprehensive error handling
- User profile management

**State Structure:**
```javascript
{
  user: null,                    // Current user data
  accessToken: null,             // JWT access token
  refreshToken: null,            // JWT refresh token
  isAuthenticated: false,        // Authentication status
  loading: false,                // Loading state
  error: null,                   // Error messages
  success: null                  // Success messages
}
```

**Available Actions:**
- `loginUser(credentials)` - User login
- `signupUser(userData)` - User registration
- `logoutUser()` - User logout
- `refreshToken()` - Refresh access token
- `getCurrentUser()` - Fetch user profile
- `updateUserProfile(userData)` - Update user profile
- `changePassword(passwordData)` - Change password

### 2. Auth Hook (`src/hooks/useAuth.js`)

A custom hook that provides easy access to authentication functionality.

**Usage:**
```javascript
import { useAuth } from '../hooks/useAuth';

const MyComponent = () => {
  const { 
    user, 
    isAuthenticated, 
    loading, 
    error, 
    login, 
    logout 
  } = useAuth();

  // Use authentication functions
};
```

**Available Functions:**
- `login(credentials)` - Login with email/password
- `signup(userData)` - Register new user
- `logout()` - Logout user
- `refresh()` - Manually refresh token
- `getCurrentUserProfile()` - Fetch user profile
- `updateProfile(userData)` - Update profile
- `changeUserPassword(passwordData)` - Change password
- `clearAuthError()` - Clear error messages
- `clearAuthSuccess()` - Clear success messages

### 3. Protected Route (`src/components/auth/ProtectedRoute.jsx`)

A component that protects routes based on authentication status.

**Usage:**
```javascript
// Protected route (requires authentication)
<ProtectedRoute requireAuth={true}>
  <Dashboard />
</ProtectedRoute>

// Public route (redirects if authenticated)
<ProtectedRoute requireAuth={false}>
  <SignIn />
</ProtectedRoute>
```

## Authentication Flow

### 1. Login Flow
1. User enters credentials
2. `loginUser` action dispatched
3. API call to `/api/user/login/`
4. Tokens stored in localStorage
5. User redirected to dashboard
6. User profile fetched automatically

### 2. Token Refresh Flow
1. API call fails with 401
2. Interceptor catches the error
3. Refresh token used to get new access token
4. Original request retried with new token
5. If refresh fails, user logged out

### 3. Logout Flow
1. `logoutUser` action dispatched
2. Optional logout API call
3. Tokens removed from localStorage
4. User redirected to signin page

## Usage Examples

### Login Component
```javascript
import { useAuth } from '../hooks/useAuth';

const SignIn = () => {
  const { login, loading, error } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData);
    } catch (error) {
      // Error handled by the hook
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields */}
      <button disabled={loading}>
        {loading ? 'Signing in...' : 'Sign in'}
      </button>
      {error && <div className="error">{error}</div>}
    </form>
  );
};
```

### Protected Component
```javascript
import { useAuth } from '../hooks/useAuth';

const Dashboard = () => {
  const { user, logout } = useAuth();

  return (
    <div>
      <h1>Welcome, {user?.first_name}!</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
};
```

## API Integration

### Request Format

**Login:**
```javascript
{
  email: "user@example.com",
  password: "password123"
}
```

**Signup:**
```javascript
{
  username: "johndoe",
  email: "john@example.com",
  password: "password123",
  password_confirm: "password123",
  first_name: "John",
  last_name: "Doe",
  phone_number: "+1234567890"
}
```

**Token Refresh:**
```javascript
{
  refresh: "refresh_token_here"
}
```

### Response Format

**Login/Signup Success:**
```javascript
{
  message: "User registered successfully",
  user: {
    id: 1,
    username: "johndoe",
    email: "john@example.com",
    first_name: "John",
    last_name: "Doe",
    phone_number: "+1234567890",
    profile_picture: null,
    is_verified: false,
    date_joined: "2025-08-19T10:06:52.812480Z"
  },
  tokens: {
    access: "access_token_here",
    refresh: "refresh_token_here"
  }
}
```

**Token Refresh Success:**
```javascript
{
  tokens: {
    access: "new_access_token_here"
  }
}
```

## Error Handling

The system handles various error scenarios:

1. **Network Errors** - Displayed to user with retry options
2. **Authentication Errors** - Automatic logout and redirect
3. **Validation Errors** - Field-specific error messages
4. **Token Expiration** - Automatic refresh or logout

## Security Features

- **JWT Tokens** - Secure token-based authentication
- **Automatic Refresh** - Seamless token renewal
- **Secure Storage** - Tokens stored in localStorage
- **Route Protection** - Unauthorized access prevention
- **Error Sanitization** - Safe error message display

## Configuration

### Environment Variables

Create a `.env` file in your project root:

```env
VITE_API_BASE_URL=http://localhost:8000/api
```

### Customization

You can customize the authentication system by:

1. **Modifying API endpoints** in `authSlice.js`
2. **Adding custom validation** in form components
3. **Extending user profile** fields
4. **Customizing error messages** in the slice
5. **Adding additional auth methods** (OAuth, etc.)

## Testing

The authentication system can be tested by:

1. **Manual Testing** - Using the UI components
2. **API Testing** - Direct API endpoint testing
3. **Token Testing** - Testing token refresh scenarios
4. **Error Testing** - Testing various error conditions

## Troubleshooting

### Common Issues

1. **Token not refreshing** - Check refresh token validity
2. **Login not working** - Verify API endpoint and credentials
3. **Protected routes not working** - Check authentication state
4. **User data not loading** - Verify user profile endpoint

### Debug Mode

Enable debug logging by adding to your browser console:

```javascript
localStorage.setItem('auth_debug', 'true');
```

## Future Enhancements

- [ ] **OAuth Integration** - Google, Facebook, GitHub login
- [ ] **Two-Factor Authentication** - 2FA support
- [ ] **Session Management** - Multiple device sessions
- [ ] **Password Reset** - Email-based password reset
- [ ] **Account Verification** - Email verification flow
- [ ] **Role-Based Access** - User roles and permissions

## Support

For issues or questions about the authentication system:

1. Check the browser console for errors
2. Verify API endpoint availability
3. Test with different user accounts
4. Review network requests in DevTools
