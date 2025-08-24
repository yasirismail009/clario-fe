import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { authAPI } from './authSlice';

// Async thunk for connecting Meta account
export const connectMetaAccount = createAsyncThunk(
  'meta/connectAccount',
  async (processedData, { rejectWithValue }) => {
    try {
      console.log('=== CONNECTING META ACCOUNT ===');
      console.log('Processed Data:', processedData);
      
      // Send the complete processed data to the API
      const response = await authAPI.post('/meta/connect/', processedData);

      console.log('Meta connection response:', response.data);
      return response.data;
    } catch (error) {
      console.error('Error connecting Meta account:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk for fetching Meta accounts
export const fetchMetaAccounts = createAsyncThunk(
  'meta/fetchAccounts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await authAPI.get('/meta/accounts/');

      return response.data;
    } catch (error) {
      console.error('Error fetching Meta accounts:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk for disconnecting Meta account
export const disconnectMetaAccount = createAsyncThunk(
  'meta/disconnectAccount',
  async (accountId, { rejectWithValue }) => {
    try {
      const response = await authAPI.delete(`/meta/connect/${accountId}/`);

      return { accountId, data: response.data };
    } catch (error) {
      console.error('Error disconnecting Meta account:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk for fetching Meta connections
export const fetchMetaConnections = createAsyncThunk(
  'meta/fetchConnections',
  async (_, { rejectWithValue }) => {
    try {
      console.log('=== FETCHING META CONNECTIONS ===');
      const response = await authAPI.get('/meta/connections/');
      console.log('Meta connections response:', response.data);
      console.log('Response data type:', typeof response.data);
      console.log('Response data keys:', Object.keys(response.data));
      return response.data;
    } catch (error) {
      console.error('Error fetching Meta connections:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

// Async thunk for fetching page posts
export const fetchPagePosts = createAsyncThunk(
  'meta/fetchPagePosts',
  async (pageId, { rejectWithValue }) => {
    try {
      console.log('=== FETCHING PAGE POSTS ===');
      console.log('Page ID:', pageId);
      const response = await authAPI.get(`/meta/page-posts/${pageId}/`);
      console.log('Page posts response:', response.data);
      return { pageId, data: response.data };
    } catch (error) {
      console.error('Error fetching page posts:', error);
      return rejectWithValue(error.response?.data || error.message);
    }
  }
);

const initialState = {
  accounts: [],
  connectedAccounts: [],
  connections: {},
  userProfile: null,
  userToken: null,
  pages: [],
  instagramAccounts: [],
  totalPages: 0,
  pagesWithInstagramCount: 0,
  subscriptionSummary: {},
  pagePosts: {}, // Store posts by page ID
  postsLoading: false,
  postsError: null,
  loading: false,
  error: null,
  connectionStatus: 'idle', // 'idle' | 'connecting' | 'connected' | 'failed'
  lastConnectedAccount: null
};

const metaSlice = createSlice({
  name: 'meta',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    resetConnectionStatus: (state) => {
      state.connectionStatus = 'idle';
      state.lastConnectedAccount = null;
    },
    setConnectionStatus: (state, action) => {
      state.connectionStatus = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // Connect Meta Account
      .addCase(connectMetaAccount.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.connectionStatus = 'connecting';
      })
      .addCase(connectMetaAccount.fulfilled, (state, action) => {
        state.loading = false;
        state.connectionStatus = 'connected';
        state.lastConnectedAccount = action.payload;
        state.error = null;
        
        // Add the connected account to the list if it's not already there
        const existingIndex = state.connectedAccounts.findIndex(
          account => account.id === action.payload.id
        );
        
        if (existingIndex === -1) {
          state.connectedAccounts.push(action.payload);
        } else {
          state.connectedAccounts[existingIndex] = action.payload;
        }
        
        console.log('Meta account connected successfully:', action.payload);
      })
      .addCase(connectMetaAccount.rejected, (state, action) => {
        state.loading = false;
        state.connectionStatus = 'failed';
        state.error = action.payload || 'Failed to connect Meta account';
        console.error('Meta account connection failed:', action.payload);
      })
      
      // Fetch Meta Accounts
      .addCase(fetchMetaAccounts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMetaAccounts.fulfilled, (state, action) => {
        state.loading = false;
        state.accounts = action.payload.accounts || [];
        state.connectedAccounts = action.payload.connected_accounts || [];
        state.error = null;
      })
      .addCase(fetchMetaAccounts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch Meta accounts';
      })
      
      // Disconnect Meta Account
      .addCase(disconnectMetaAccount.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(disconnectMetaAccount.fulfilled, (state, action) => {
        state.loading = false;
        // Remove the disconnected account from the list
        state.connectedAccounts = state.connectedAccounts.filter(
          account => account.id !== action.payload.accountId
        );
        state.error = null;
      })
      .addCase(disconnectMetaAccount.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to disconnect Meta account';
      })
      
      // Fetch Meta Connections
      .addCase(fetchMetaConnections.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMetaConnections.fulfilled, (state, action) => {
        state.loading = false;
        console.log('=== FETCH META CONNECTIONS FULFILLED ===');
        console.log('Action payload:', action.payload);
        
        // Handle the new API response structure
        const responseData = action.payload.data || action.payload;
        
        // Store the main connections data
        state.connections = responseData.meta_connections || {};
        
        // Store additional data from the new response structure
        state.userProfile = responseData.user_profile;
        state.userToken = responseData.user_token;
        state.pages = responseData.pages || [];
        state.instagramAccounts = responseData.instagram_accounts || [];
        state.totalPages = responseData.total_pages || 0;
        state.pagesWithInstagramCount = responseData.pages_with_instagram_count || 0;
        state.subscriptionSummary = responseData.subscription_summary || {};
        
        state.error = null;
        console.log('Meta connections stored in state:', state.connections);
        console.log('Pages stored in state:', state.pages);
        console.log('Instagram accounts stored in state:', state.instagramAccounts);
      })
      .addCase(fetchMetaConnections.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch Meta connections';
        console.error('Meta connections fetch failed:', action.payload);
      })
      
      // Fetch Page Posts
      .addCase(fetchPagePosts.pending, (state) => {
        state.postsLoading = true;
        state.postsError = null;
      })
      .addCase(fetchPagePosts.fulfilled, (state, action) => {
        state.postsLoading = false;
        const { pageId, data } = action.payload;
        // Handle the new API response structure
        const posts = data.data?.posts || data.posts || [];
        state.pagePosts[pageId] = posts;
        state.postsError = null;
        console.log(`Page posts stored for page ${pageId}:`, state.pagePosts[pageId]);
      })
      .addCase(fetchPagePosts.rejected, (state, action) => {
        state.postsLoading = false;
        state.postsError = action.payload || 'Failed to fetch page posts';
        console.error('Page posts fetch failed:', action.payload);
      });
  }
});

export const { clearError, resetConnectionStatus, setConnectionStatus } = metaSlice.actions;

// Selectors
export const selectMetaAccounts = (state) => state.meta.accounts;
export const selectConnectedMetaAccounts = (state) => state.meta.connectedAccounts;
export const selectMetaConnections = (state) => state.meta.connections;
export const selectMetaLoading = (state) => state.meta.loading;
export const selectMetaError = (state) => state.meta.error;
export const selectMetaConnectionStatus = (state) => state.meta.connectionStatus;
export const selectLastConnectedAccount = (state) => state.meta.lastConnectedAccount;

// New selectors for the updated API response
export const selectMetaUserProfile = (state) => state.meta.userProfile;
export const selectMetaUserToken = (state) => state.meta.userToken;
export const selectMetaPages = (state) => state.meta.pages;
export const selectMetaInstagramAccounts = (state) => state.meta.instagramAccounts;
export const selectMetaTotalPages = (state) => state.meta.totalPages;
export const selectMetaPagesWithInstagramCount = (state) => state.meta.pagesWithInstagramCount;
export const selectMetaSubscriptionSummary = (state) => state.meta.subscriptionSummary;

// Page posts selectors
export const selectPagePosts = (state, pageId) => state.meta.pagePosts[pageId] || [];
export const selectPostsLoading = (state) => state.meta.postsLoading;
export const selectPostsError = (state) => state.meta.postsError;

export default metaSlice.reducer;
