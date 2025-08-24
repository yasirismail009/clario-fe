import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  InformationCircleIcon,
  XMarkIcon,
  UserIcon,
  GlobeAltIcon,
  PhotoIcon,
  ChartBarIcon,
  CalendarIcon,
  CogIcon,
  EyeIcon,
  HeartIcon,
  ChatBubbleLeftIcon,
  ShareIcon,
  LinkIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  ClockIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import { 
  fetchMetaConnections,
  selectMetaLoading, 
  selectMetaError, 
  selectMetaConnectionStatus,
  selectMetaConnections,
  selectMetaUserProfile,
  selectMetaUserToken,
  selectMetaPages,
  selectMetaInstagramAccounts,
  selectMetaTotalPages,
  selectMetaPagesWithInstagramCount,
  selectMetaSubscriptionSummary,
  clearError
} from '../store/slices/metaSlice';

const MetaDashboard = () => {
  const dispatch = useDispatch();

  // Meta slice selectors
  const metaLoading = useSelector(selectMetaLoading);
  const metaError = useSelector(selectMetaError);
  const metaConnectionStatus = useSelector(selectMetaConnectionStatus);
  const metaConnections = useSelector(selectMetaConnections);
  const userProfile = useSelector(selectMetaUserProfile);
  const userToken = useSelector(selectMetaUserToken);
  const metaPages = useSelector(selectMetaPages);
  const metaInstagramAccounts = useSelector(selectMetaInstagramAccounts);
  const metaTotalPages = useSelector(selectMetaTotalPages);
  const metaPagesWithInstagramCount = useSelector(selectMetaPagesWithInstagramCount);
  const metaSubscriptionSummary = useSelector(selectMetaSubscriptionSummary);

  // State management
  const [activeTab, setActiveTab] = useState('overview');
  const [refreshLoading, setRefreshLoading] = useState(false);

  // Clear errors on component mount
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  // Fetch connections on component mount
  useEffect(() => {
    if (!metaConnections || Object.keys(metaConnections).length === 0) {
      dispatch(fetchMetaConnections());
    }
  }, [dispatch, metaConnections]);

  const handleRefresh = async () => {
    setRefreshLoading(true);
    await dispatch(fetchMetaConnections());
    setRefreshLoading(false);
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const formatNumber = (num) => {
    if (!num) return '0';
    if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`;
    if (num >= 1000) return `${(num / 1000).toFixed(1)}K`;
    return num.toString();
  };

  const getConnectionStatusColor = (status) => {
    switch (status) {
      case 'connected': return 'text-green-600 dark:text-green-400';
      case 'connecting': return 'text-blue-600 dark:text-blue-400';
      case 'failed': return 'text-red-600 dark:text-red-400';
      default: return 'text-gray-600 dark:text-gray-400';
    }
  };

  const getConnectionStatusIcon = (status) => {
    switch (status) {
      case 'connected': return <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400" />;
      case 'connecting': return <ArrowPathIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 animate-spin" />;
      case 'failed': return <ExclamationTriangleIcon className="h-5 w-5 text-red-600 dark:text-red-400" />;
      default: return <InformationCircleIcon className="h-5 w-5 text-gray-600 dark:text-gray-400" />;
    }
  };

  const tabs = [
    { id: 'overview', name: 'Overview', icon: ChartBarIcon },
    { id: 'pages', name: 'Facebook Pages', icon: BuildingOfficeIcon },
    { id: 'instagram', name: 'Instagram Accounts', icon: PhotoIcon },
    { id: 'subscription', name: 'Subscription', icon: DocumentTextIcon },
    { id: 'settings', name: 'Connection Settings', icon: CogIcon }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Meta Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Detailed view of your Meta platform connections and data
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 sm:mt-0">
          <button
            onClick={handleRefresh}
            disabled={refreshLoading || metaLoading}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white rounded-lg transition-colors"
          >
            <ArrowPathIcon className={`h-4 w-4 ${refreshLoading || metaLoading ? 'animate-spin' : ''}`} />
            <span>Refresh</span>
          </button>
        </div>
      </div>

      {/* Error Message */}
      {metaError && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4"
        >
          <div className="flex items-center">
            <ExclamationTriangleIcon className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
            <span className="text-red-800 dark:text-red-200">{metaError}</span>
          </div>
        </motion.div>
      )}

      {/* Loading State */}
      {metaLoading && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
        >
          <div className="flex items-center">
            <ArrowPathIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 animate-spin" />
            <span className="text-blue-800 dark:text-blue-200">Loading Meta data...</span>
          </div>
        </motion.div>
      )}

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex space-x-8">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Connection Status Card */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Connection Status</h3>
                {getConnectionStatusIcon(metaConnectionStatus)}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{metaTotalPages}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Pages</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{metaPagesWithInstagramCount}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Pages with Instagram</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">{metaInstagramAccounts?.length || 0}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Instagram Accounts</div>
                </div>
              </div>
            </div>

            {/* User Profile Card */}
            {userProfile && (
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
                <div className="flex items-center mb-4">
                  <UserIcon className="h-6 w-6 text-gray-600 dark:text-gray-400 mr-2" />
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">User Profile</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Name</label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-white">{userProfile.name || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Email</label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-white">{userProfile.email || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">ID</label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-white">{userProfile.id || 'N/A'}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Token Status</label>
                    <p className="mt-1 text-sm text-gray-900 dark:text-white">
                      {userToken ? 'Valid' : 'Invalid/Missing'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                    <GlobeAltIcon className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Connected Platforms</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {metaConnections ? Object.keys(metaConnections).length : 0}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-green-100 dark:bg-green-900/20 rounded-lg">
                    <BuildingOfficeIcon className="h-6 w-6 text-green-600 dark:text-green-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Pages</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metaTotalPages}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/20 rounded-lg">
                    <PhotoIcon className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Instagram Accounts</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">{metaInstagramAccounts?.length || 0}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4">
                <div className="flex items-center">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/20 rounded-lg">
                    <LinkIcon className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600 dark:text-gray-400">Connection Status</p>
                    <p className={`text-2xl font-bold ${getConnectionStatusColor(metaConnectionStatus)}`}>
                      {metaConnectionStatus || 'idle'}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'pages' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Facebook Pages</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Manage your connected Facebook business pages
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                    {metaPages?.length || 0} pages
                  </span>
                  <button
                    onClick={() => window.open('https://business.facebook.com/', '_blank')}
                    className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <GlobeAltIcon className="h-4 w-4" />
                    <span>Explore More</span>
                  </button>
                </div>
              </div>
              
              {metaPages && metaPages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {metaPages.map((page, index) => (
                                         <div key={page.id || index} className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
                            <span className="text-white text-lg">📘</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 dark:text-white truncate">{page.name}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                              {page.category || 'Business Page'}
                            </p>
                          </div>
                        </div>
                        {page.instagram_business_account && (
                          <div className="flex items-center space-x-1 bg-purple-100 dark:bg-purple-900/20 px-2 py-1 rounded-full">
                            <PhotoIcon className="h-3 w-3 text-purple-600 dark:text-purple-400" />
                            <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">IG</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Followers</span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {page.fan_count ? formatNumber(page.fan_count) : 'N/A'}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Page ID</span>
                          <span className="text-xs text-gray-600 dark:text-gray-400 font-mono truncate max-w-20">
                            {page.id}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => window.open(`https://facebook.com/${page.id}`, '_blank')}
                            className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium transition-colors"
                          >
                            View Page
                          </button>
                          <button
                            onClick={() => window.open(`https://business.facebook.com/overview?tab=page_insights&page_id=${page.id}`, '_blank')}
                            className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                          >
                            Insights
                          </button>
                        </div>
                      </div>
                      
                                             <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                         <button
                           onClick={() => window.location.href = `/meta-page-detail/${page.id}`}
                           className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                         >
                           <EyeIcon className="h-4 w-4" />
                           <span>View Details</span>
                         </button>
                       </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BuildingOfficeIcon className="h-8 w-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Facebook Pages</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                    Connect your Facebook business pages to start managing your social media presence and view detailed insights.
                  </p>
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => window.location.href = '/integrations'}
                      className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                      Connect Pages
                    </button>
                    <button
                      onClick={() => window.open('https://business.facebook.com/', '_blank')}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'instagram' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Instagram Business Accounts</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                    Manage your connected Instagram business accounts
                  </p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full">
                    {metaInstagramAccounts?.length || 0} accounts
                  </span>
                  <button
                    onClick={() => window.open('https://business.facebook.com/creatorstudio/', '_blank')}
                    className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-colors text-sm font-medium"
                  >
                    <PhotoIcon className="h-4 w-4" />
                    <span>Explore More</span>
                  </button>
                </div>
              </div>
              
              {metaInstagramAccounts && metaInstagramAccounts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {metaInstagramAccounts.map((account, index) => (
                                         <div key={account.id || index} className="bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <div className="w-12 h-12 bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500 rounded-xl flex items-center justify-center shadow-sm">
                            <span className="text-white text-lg">📷</span>
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-semibold text-gray-900 dark:text-white truncate">@{account.username}</h4>
                            <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                              {account.name || 'Business Account'}
                            </p>
                          </div>
                        </div>
                        {account.verified && (
                          <div className="flex items-center space-x-1 bg-blue-100 dark:bg-blue-900/20 px-2 py-1 rounded-full">
                            <StarIcon className="h-3 w-3 text-blue-600 dark:text-blue-400" />
                            <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">Verified</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Followers</span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {formatNumber(account.followers_count || 0)}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Posts</span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {formatNumber(account.media_count || 0)}
                          </span>
                        </div>
                        
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-gray-500 dark:text-gray-400">Following</span>
                          <span className="text-sm font-semibold text-gray-900 dark:text-white">
                            {formatNumber(account.follows_count || 0)}
                          </span>
                        </div>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-gray-200 dark:border-gray-600">
                        <div className="flex items-center justify-between">
                          <button
                            onClick={() => window.open(`https://instagram.com/${account.username}`, '_blank')}
                            className="text-xs text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors"
                          >
                            View Profile
                          </button>
                          <button
                            onClick={() => window.open(`https://business.facebook.com/creatorstudio/?tab=instagram_content_posts&instagram_account_id=${account.id}`, '_blank')}
                            className="text-xs text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 transition-colors"
                          >
                            Creator Studio
                          </button>
                        </div>
                      </div>
                      
                                             <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-600">
                         <button
                           onClick={() => window.location.href = `/meta-instagram-detail/${account.id}`}
                           className="w-full flex items-center justify-center space-x-2 px-3 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-colors text-sm font-medium"
                         >
                           <EyeIcon className="h-4 w-4" />
                           <span>View Details</span>
                         </button>
                       </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
                    <PhotoIcon className="h-8 w-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No Instagram Accounts</h4>
                  <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                    Connect your Instagram business accounts to start managing your content and view detailed analytics.
                  </p>
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => window.location.href = '/integrations'}
                      className="px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-lg transition-colors text-sm font-medium"
                    >
                      Connect Accounts
                    </button>
                    <button
                      onClick={() => window.open('https://business.facebook.com/creatorstudio/', '_blank')}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors text-sm font-medium"
                    >
                      Learn More
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'subscription' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <DocumentTextIcon className="h-6 w-6 text-gray-600 dark:text-gray-400 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Subscription Summary</h3>
              </div>
              
              {metaSubscriptionSummary && Object.keys(metaSubscriptionSummary).length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Subscription Details</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Status:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {metaSubscriptionSummary.status || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Type:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {metaSubscriptionSummary.type || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Created:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatDate(metaSubscriptionSummary.created_time)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Updated:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatDate(metaSubscriptionSummary.updated_time)}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-3">Webhook Information</h4>
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Callback URL:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {metaSubscriptionSummary.callback_url || 'N/A'}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Verify Token:</span>
                        <span className="text-sm font-medium text-gray-900 dark:text-white">
                          {metaSubscriptionSummary.verify_token ? 'Set' : 'Not Set'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <DocumentTextIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-600 dark:text-gray-400">No subscription data available</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <div className="flex items-center mb-4">
                <CogIcon className="h-6 w-6 text-gray-600 dark:text-gray-400 mr-2" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Connection Settings</h3>
              </div>
              
              <div className="space-y-4">
                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Connection Information</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Connection Status</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        <span className={`inline-flex items-center ${getConnectionStatusColor(metaConnectionStatus)}`}>
                          {getConnectionStatusIcon(metaConnectionStatus)}
                          <span className="ml-1 capitalize">{metaConnectionStatus || 'idle'}</span>
                        </span>
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Token Status</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {userToken ? (
                          <span className="text-green-600 dark:text-green-400">Valid</span>
                        ) : (
                          <span className="text-red-600 dark:text-red-400">Invalid/Missing</span>
                        )}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Last Updated</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {formatDate(new Date().toISOString())}
                      </p>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Data Sources</label>
                      <p className="mt-1 text-sm text-gray-900 dark:text-white">
                        {metaConnections ? Object.keys(metaConnections).join(', ') : 'None'}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Available Permissions</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Pages Read</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Instagram Basic</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">User Profile</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircleIcon className="h-4 w-4 text-green-600 dark:text-green-400" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">Business Management</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MetaDashboard;
