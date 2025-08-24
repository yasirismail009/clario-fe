# Meta Business Suite Connection

This document describes the implementation of Meta Business Suite connection that allows you to connect all Facebook Pages and Instagram Business Accounts with individual access tokens in a single OAuth flow.

## Overview

The Meta Business Suite connection provides a unified way to access all your Meta business assets through a single OAuth flow. This includes:

- **Facebook Pages**: All connected Facebook Pages with individual access tokens
- **Instagram Business Accounts**: All connected Instagram Business Accounts with individual access tokens
- **Business Management**: Complete business management capabilities
- **Analytics & Insights**: Access to analytics and insights data

## Features

### Single Connection Flow
- One button to connect all Meta business assets
- Individual access tokens for each page and account
- Comprehensive permissions for full business management

### Console Output
The implementation provides detailed console logging with:

#### Facebook Pages JSON Data
```json
[
  {
    "page": {
      "id": "123456789",
      "name": "My Business Page",
      "access_token": "EAACw...",
      "long_lived_access_token": "EAACw...",
      "token_type": "PAGE",
      "token_expires_in": 5183944
    },
    "user_access_token": "EAAHm...",
    "long_lived_token": "ABAEs..."
  }
]
```

#### Instagram Accounts JSON Data
```json
[
  {
    "instagram_account": {
      "id": "17841405309211844",
      "username": "mybusiness",
      "name": "mybusiness",
      "profile_picture_url": "https://...",
      "biography": "Business description",
      "followers_count": 1000,
      "follows_count": 500,
      "media_count": 50
    },
    "page_access_token": "EAACw...",
    "user_access_token": "EAAHm...",
    "long_lived_token": "ABAEs..."
  }
]
```

## Implementation Details

### Component Structure

#### `MetaBusinessSuiteConnect.jsx`
- Main component for initiating Meta Business Suite connection
- Modern UI with Facebook and Instagram branding
- Comprehensive permission scopes for full business access
- Detailed information about what will be connected

#### `facebookLoginForBusinessUtils.js`
- Core utility functions for Facebook Login for Business flow
- Handles token exchange, page fetching, and Instagram account data
- Provides comprehensive error handling and logging
- Manages long-lived token exchange and refresh

### OAuth Flow

#### Step 1: Authorization
```
https://www.facebook.com/dialog/oauth
  ?client_id={app-id}
  &display=page
  &extras={"setup":{"channel":"IG_API_ONBOARDING"}}
  &redirect_uri={redirect-uri}
  &response_type=token
  &scope=pages_show_list,pages_read_engagement,pages_manage_posts,pages_manage_metadata,pages_manage_engagement,pages_manage_instant_articles,pages_manage_ads,pages_manage_webhooks,instagram_basic,instagram_content_publish,instagram_manage_comments,instagram_manage_insights,instagram_manage_messages,business_management,ads_management,ads_read,read_insights
```

#### Step 2: Token Exchange
- Extract access token from URL fragment
- Exchange for long-lived token
- Fetch user's Facebook Pages

#### Step 3: Page and Instagram Data
- Get all Facebook Pages with access tokens
- Fetch Instagram Business Account details for each page
- Compile complete business data

### Permission Scopes

The implementation requests comprehensive permissions:

#### Facebook Pages
- `pages_show_list` - List all pages
- `pages_read_engagement` - Read page engagement data
- `pages_manage_posts` - Manage page posts
- `pages_manage_metadata` - Manage page metadata
- `pages_manage_engagement` - Manage page engagement
- `pages_manage_instant_articles` - Manage instant articles
- `pages_manage_ads` - Manage page ads
- `pages_manage_webhooks` - Manage webhooks

#### Instagram Business
- `instagram_basic` - Basic Instagram account access
- `instagram_content_publish` - Publish content to Instagram
- `instagram_manage_comments` - Manage Instagram comments
- `instagram_manage_insights` - Access Instagram insights
- `instagram_manage_messages` - Manage Instagram messages

#### Business Management
- `business_management` - Manage business accounts
- `ads_management` - Manage ads
- `ads_read` - Read ad data
- `read_insights` - Read insights data

## Environment Variables

Add these to your `.env` file:

```env
VITE_META_APP_ID=your_meta_app_id
VITE_META_APP_SECRET=your_meta_app_secret
```

## Setup Instructions

### 1. Meta App Dashboard Setup

1. Go to [Meta App Dashboard](https://developers.facebook.com/apps/)
2. Create or select your app
3. Add the **Facebook Login** product to your app
4. Add the **Instagram Basic Display** product to your app
5. Configure Facebook Login settings:
   - Add OAuth redirect URIs
   - Enable Facebook Login for Business
   - Configure Instagram API setup

### 2. App Configuration

1. Set up your redirect URI in the App Dashboard:
   ```
   https://yourdomain.com/integrations
   ```

2. Add environment variables to your `.env` file:
   ```env
   VITE_META_APP_ID=your_meta_app_id
   VITE_META_APP_SECRET=your_meta_app_secret
   ```

3. Ensure your app has the required permissions and features:
   - Facebook Login for Business
   - Instagram Basic Display API
   - Business Management API
   - Pages API
   - Instagram Graph API

### 3. Testing

1. Start your development server
2. Navigate to the integrations page
3. Click "Connect Meta Business Suite"
4. Complete the Facebook authorization flow
5. Check the console for the business data

## Console Output

### Facebook Pages Data
```json
[
  {
    "page": {
      "id": "123456789",
      "name": "My Business Page",
      "access_token": "EAACw...",
      "long_lived_access_token": "EAACw...",
      "token_type": "PAGE",
      "token_expires_in": 5183944
    },
    "user_access_token": "EAAHm...",
    "long_lived_token": "ABAEs..."
  }
]
```

### Instagram Accounts Data
```json
[
  {
    "instagram_account": {
      "id": "17841405309211844",
      "username": "mybusiness",
      "name": "mybusiness",
      "profile_picture_url": "https://...",
      "biography": "Business description",
      "followers_count": 1000,
      "follows_count": 500,
      "media_count": 50
    },
    "page_access_token": "EAACw...",
    "user_access_token": "EAAHm...",
    "long_lived_token": "ABAEs..."
  }
]
```

## API Endpoints Used

### Authorization
- `https://www.facebook.com/dialog/oauth` - Get access token

### Token Exchange
- `https://graph.facebook.com/oauth/access_token` - Exchange for long-lived token

### Page Data
- `https://graph.facebook.com/me/accounts` - Get user's pages
- `https://graph.facebook.com/{page-id}` - Get page details

### Instagram Data
- `https://graph.facebook.com/{page-id}?fields=instagram_business_account` - Get Instagram account
- `https://graph.facebook.com/{instagram-account-id}` - Get Instagram details

## Error Handling

The implementation includes comprehensive error handling for:

- Authorization errors (user denied, invalid scope, etc.)
- Token exchange failures
- Network errors
- Invalid responses
- Missing environment variables
- Page access issues
- Instagram account access issues

## Token Management

### User Access Token
- Short-lived token from OAuth flow
- Exchanged for long-lived token (60 days)
- Used for API calls and page access

### Page Access Tokens
- Individual tokens for each Facebook Page
- Long-lived tokens (60 days)
- Used for page-specific API calls

### Instagram Access
- Instagram accounts use Facebook Page access tokens
- No separate Instagram tokens needed
- Page token provides Instagram API access

## Security Considerations

1. **App Secret**: Never expose the Meta App Secret in client-side code
2. **Token Storage**: Store tokens securely and never expose them in URLs
3. **HTTPS**: Always use HTTPS in production
4. **Redirect URIs**: Validate redirect URIs to prevent open redirect attacks
5. **Permissions**: Only request necessary permissions

## Troubleshooting

### Common Issues

1. **"Invalid redirect_uri"**
   - Check that the redirect URI matches exactly in Meta Dashboard
   - Ensure protocol (http/https) is correct
   - Verify port number and path

2. **"Token exchange failed"**
   - Verify your Meta App ID and App Secret
   - Check that the access token hasn't expired
   - Ensure the redirect URI matches

3. **"No pages found"**
   - Verify the user has Facebook Pages
   - Check that the required permissions were granted
   - Ensure the user is a page admin

4. **"No Instagram accounts found"**
   - Verify pages have connected Instagram Business Accounts
   - Check that Instagram permissions were granted
   - Ensure Instagram accounts are Business accounts

### Debug Mode

Enable debug logging by checking the browser console for detailed information about:
- Authorization URL construction
- Token exchange process
- Page data retrieval
- Instagram account data retrieval
- Error details

## Migration from Previous Implementations

If migrating from other implementations:

1. Update environment variables:
   - Use `VITE_META_APP_ID` and `VITE_META_APP_SECRET`
   - Remove any Instagram-specific variables

2. Update component imports:
   - Use `MetaBusinessSuiteConnect` component
   - Import from `facebookLoginForBusinessUtils`

3. Update redirect handling:
   - Handle Facebook Login for Business redirects
   - Process both Facebook pages and Instagram accounts

4. Test the new flow thoroughly

## Support

For issues related to:
- Meta API: Check [Meta for Developers](https://developers.facebook.com/)
- Facebook Login: Check [Facebook Login Documentation](https://developers.facebook.com/docs/facebook-login/)
- Instagram API: Check [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- Implementation: Check the console logs and error messages

## Changelog

### v2.0.0
- Complete rewrite for Meta Business Suite connection
- Single OAuth flow for all business assets
- Individual access tokens for each page and account
- Modern UI with comprehensive information
- Enhanced error handling and debugging
- Complete business management capabilities
