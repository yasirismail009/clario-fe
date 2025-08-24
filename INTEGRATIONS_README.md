# Social Media Integrations Page

A modern, responsive integrations page focused on Facebook and Instagram platform connections, built with React, Tailwind CSS, and Framer Motion.

## Features

### 🎯 **Platform-Specific Focus**
- **Facebook Integration**: Connect Facebook Business accounts with OAuth flow
- **Instagram Integration**: Connect Instagram Professional accounts
- Clean, platform-specific icons and branding

### 🔐 **OAuth Authentication**
- Simulated OAuth callback handling
- Loading states during connection process
- Success/error message handling
- Token refresh functionality

### 📊 **Integration Management**
- **Connection Status**: Active/Inactive states with visual indicators
- **User Data Display**: Shows connected user information
- **Platform Metrics**: Pages and ad accounts count
- **Last Sync Information**: Timestamp of last data sync

### 🎨 **Modern UI/UX**
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Mode Support**: Full dark/light theme compatibility
- **Smooth Animations**: Framer Motion transitions
- **Interactive Cards**: Hover effects and loading states

### 🔍 **Advanced Filtering**
- **Search Functionality**: Filter integrations by name
- **Platform Filter**: Filter by Facebook or Instagram
- **Status Filter**: Filter by connection status
- **Collapsible Filters**: Toggle filter visibility

### 📱 **View Modes**
- **Grid View**: Card-based layout (default)
- **List View**: Compact list layout
- **Toggle Controls**: Easy switching between views

## Component Structure

```
IntegrationsPage/
├── Welcome Banner
├── OAuth Processing Status
├── Success/Error Messages
├── Page Header
│   ├── Title & Stats
│   ├── View Mode Toggle
│   ├── Filter Toggle
│   └── Search Bar
├── Filters Section
│   ├── Platform Filter
│   └── Status Filter
├── Integrations Grid
│   ├── Integration Cards
│   │   ├── Header (Platform Icon, Name, Status)
│   │   ├── Content (User Info, Platform Data)
│   │   └── Actions (Connect, View, Edit, etc.)
│   └── Empty State
```

## Integration Card Features

### For Connected Accounts:
- **User Profile**: Name, email, and avatar
- **Platform Data**: Number of pages and ad accounts
- **Last Sync**: Timestamp of last data synchronization
- **Action Buttons**: View, Edit, Refresh Tokens, Disconnect

### For Disconnected Accounts:
- **Connection Prompt**: Clear call-to-action
- **Platform Information**: Platform type and description
- **Connect Button**: Initiates OAuth flow

## State Management

The component uses React hooks for state management:

- `integrations`: Array of integration objects
- `loading`: Loading state for API calls
- `filters`: Search and filter state
- `viewMode`: Grid/list view toggle
- `connectingPlatforms`: Set of platforms being connected
- `oauthProcessing`: OAuth callback processing state
- `success/error`: Success and error message states

## Sample Data Structure

```javascript
{
  id: 1,
  name: 'Facebook Business',
  type: 'facebook',
  status: 'active',
  userData: {
    name: 'John Doe',
    email: 'john@example.com',
    image: null
  },
  platformData: {
    accountId: 'fb_123456',
    pages: 3,
    adAccounts: 2
  },
  lastSync: '2024-01-15T10:30:00Z',
  createdDate: '2024-01-10',
  updatedDate: '2024-01-15'
}
```

## Usage

1. **Navigate to Integrations**: Click "Integrations" in the sidebar
2. **Connect Account**: Click "Connect" on any platform card
3. **Manage Connections**: Use action buttons for connected accounts
4. **Filter & Search**: Use the search bar and filters to find specific integrations
5. **Switch Views**: Toggle between grid and list view modes

## Technical Implementation

- **React 19**: Latest React with hooks
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations and transitions
- **Heroicons**: Beautiful SVG icons
- **Responsive Design**: Mobile-first approach

## Future Enhancements

- Real OAuth implementation with backend integration
- Additional social media platforms (Twitter, LinkedIn, etc.)
- Advanced analytics and reporting
- Bulk operations (connect/disconnect multiple accounts)
- Integration templates and presets
- Webhook management for real-time updates
