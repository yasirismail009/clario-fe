import { useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import { 
  Squares2X2Icon, 
  ChartBarIcon, 
  CalendarIcon, 
  EnvelopeIcon, 
  DocumentTextIcon,
  Cog6ToothIcon,
  QuestionMarkCircleIcon,
  ExclamationTriangleIcon,
  LinkIcon,
  PlusIcon,
  ArrowPathIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline';
import { 
  selectMetaConnections, 
  selectMetaLoading, 
  fetchMetaConnections,
  selectMetaPages,
  selectMetaInstagramAccounts,
  selectMetaTotalPages,
  selectMetaPagesWithInstagramCount
} from '../store/slices/metaSlice';

const Sidebar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const metaConnections = useSelector(selectMetaConnections);
  const metaLoading = useSelector(selectMetaLoading);
  const metaPages = useSelector(selectMetaPages);
  const metaInstagramAccounts = useSelector(selectMetaInstagramAccounts);
  const metaTotalPages = useSelector(selectMetaTotalPages);
  const metaPagesWithInstagramCount = useSelector(selectMetaPagesWithInstagramCount);

  // Get real social media connections from API
  const getSocialAccounts = () => {
    const accounts = [];
    
    // Facebook - check if we have pages (which indicates Facebook connection)
    const hasFacebookPages = metaPages && metaPages.length > 0;
    if (hasFacebookPages || metaConnections?.facebook) {
      accounts.push({
        name: 'Facebook',
        type: 'facebook',
        connected: hasFacebookPages || metaConnections?.facebook?.connected || false,
        userData: metaConnections?.facebook?.data?.user || null,
        pages: metaPages?.length || metaConnections?.facebook?.data?.pages?.length || 0,
        icon: '/assets/facebook.svg'
      });
    }
    
    // Instagram - check if we have Instagram accounts
    const hasInstagramAccounts = metaInstagramAccounts && metaInstagramAccounts.length > 0;
    if (hasInstagramAccounts || metaConnections?.instagram) {
      accounts.push({
        name: 'Instagram',
        type: 'instagram',
        connected: hasInstagramAccounts || metaConnections?.instagram?.connected || false,
        userData: metaConnections?.instagram?.data?.user || null,
        pages: metaInstagramAccounts?.length || metaConnections?.instagram?.data?.pages?.length || 0,
        icon: '/assets/instagram.svg'
      });
    }
    
    return accounts;
  };

  const socialAccounts = getSocialAccounts();

  const navigationItems = [
    { name: 'Dashboard', icon: Squares2X2Icon, path: '/dashboard' },
    { 
      name: 'Integrations', 
      icon: LinkIcon, 
      path: '/integrations',
      count: socialAccounts.filter(account => account.connected).length
    },
    { name: 'Meta Dashboard', icon: GlobeAltIcon, path: '/meta-dashboard' },
    { name: 'Analytics', icon: ChartBarIcon, count: 20, path: '/analytics' },
    { name: 'Schedules', icon: CalendarIcon, path: '/schedules' },
    { name: 'Reporting', icon: DocumentTextIcon, count: 18, path: '/reporting' }
  ];

  const settingsItems = [
    { name: 'Settings', icon: Cog6ToothIcon, path: '/settings' },
  ];

  const handleNavigationClick = (path) => {
    navigate(path);
  };

  const handleRefreshConnections = () => {
    dispatch(fetchMetaConnections());
  };

  const isActive = (path) => {
    return location.pathname === path;
  };

  // Fetch connections on component mount
  useEffect(() => {
    if (!metaConnections || Object.keys(metaConnections).length === 0) {
      dispatch(fetchMetaConnections());
    }
  }, [dispatch, metaConnections]);

  return (
    <div className="w-64 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 h-screen flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">P</span>
          </div>
          <span className="text-xl font-bold text-gray-900 dark:text-white">Pingo Agency</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 p-4">
        <nav className="space-y-2">
          {navigationItems.map((item) => (
            <button
              key={item.name}
              onClick={() => handleNavigationClick(item.path)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors ${
                isActive(item.path)
                  ? 'bg-purple-100 dark:bg-purple-900 text-purple-700 dark:text-purple-300'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              <div className="flex items-center space-x-3">
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </div>
              {item.count && (
                <span className="bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 text-xs px-2 py-1 rounded-full">
                  {item.count}
                </span>
              )}
            </button>
          ))}
        </nav>

        {/* Social Media Accounts */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Social Media
            </h3>
            <div className="flex items-center space-x-1">
              <button
                onClick={handleRefreshConnections}
                disabled={metaLoading}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors disabled:opacity-50"
                title="Refresh connections"
              >
                <ArrowPathIcon className={`w-4 h-4 ${metaLoading ? 'animate-spin' : ''}`} />
              </button>
              <button
                onClick={() => navigate('/integrations')}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                title="Add new connection"
              >
                <PlusIcon className="w-4 h-4" />
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {metaLoading ? (
              <div className="text-center py-4">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto mb-2"></div>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Loading connections...
                </p>
              </div>
            ) : socialAccounts.length > 0 ? (
              socialAccounts.map((account) => (
                <button
                  key={account.name}
                  onClick={() => navigate(account.connected ? '/meta-dashboard' : '/integrations')}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors hover:bg-gray-100 dark:hover:bg-gray-800 ${
                    account.connected
                      ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800'
                      : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <img 
                        src={account.icon} 
                        alt={account.name}
                        className="w-6 h-6"
                        onError={(e) => {
                          // Fallback to emoji if SVG fails to load
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'block';
                        }}
                      />
                      <span 
                        className="w-6 h-6 text-lg hidden"
                        style={{ display: 'none' }}
                      >
                        {account.type === 'facebook' ? '📘' : account.type === 'instagram' ? '📷' : '🔗'}
                      </span>
                      {account.connected && (
                        <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-white dark:border-gray-900"></div>
                      )}
                    </div>
                    <div className="flex flex-col">
                      <span className={`font-medium text-sm ${
                        account.connected 
                          ? 'text-green-700 dark:text-green-300' 
                          : 'text-gray-700 dark:text-gray-300'
                      }`}>
                        {account.name}
                      </span>
                      {account.connected && account.userData && (
                        <span className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {account.userData.name}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    {account.connected && (
                      <span className="text-xs text-green-600 dark:text-green-400 font-medium">
                        Connected
                      </span>
                    )}
                                         {account.pages > 0 && (
                       <span className="text-xs text-gray-500 dark:text-gray-400">
                         {account.pages} page{account.pages !== 1 ? 's' : ''}
                       </span>
                     )}
                   </div>
                 </button>
               ))
            ) : (
              <div className="text-center py-4">
                <div className="w-8 h-8 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-2">
                  <LinkIcon className="w-4 h-4 text-gray-400" />
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
                  No connections
                </p>
                <button
                  onClick={() => navigate('/integrations')}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                >
                  Connect accounts
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Settings */}
        <div className="mt-8">
          <div className="space-y-2">
            {settingsItems.map((item) => (
              <button
                key={item.name}
                onClick={() => handleNavigationClick(item.path)}
                className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Add New Account Button */}
      
    </div>
  );
};

export default Sidebar;
