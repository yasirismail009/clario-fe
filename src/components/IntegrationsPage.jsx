import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowPathIcon,
  InformationCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import { 
  connectMetaAccount, 
  fetchMetaConnections,
  selectMetaLoading, 
  selectMetaError, 
  selectMetaConnectionStatus,
  selectLastConnectedAccount,
  selectMetaConnections,
  selectMetaPages,
  selectMetaInstagramAccounts,
  selectMetaTotalPages,
  selectMetaPagesWithInstagramCount,
  selectMetaSubscriptionSummary,
  clearError,
  resetConnectionStatus
} from '../store/slices/metaSlice';
import FacebookLoginForBusiness from './FacebookLoginForBusiness';

const IntegrationsPage = () => {
  const location = useLocation();
  const dispatch = useDispatch();

  // Meta slice selectors
  const metaLoading = useSelector(selectMetaLoading);
  const metaError = useSelector(selectMetaError);
  const metaConnectionStatus = useSelector(selectMetaConnectionStatus);
  const lastConnectedAccount = useSelector(selectLastConnectedAccount);
  const metaConnections = useSelector(selectMetaConnections);
  const metaPages = useSelector(selectMetaPages);
  const metaInstagramAccounts = useSelector(selectMetaInstagramAccounts);
  const metaTotalPages = useSelector(selectMetaTotalPages);
  const metaPagesWithInstagramCount = useSelector(selectMetaPagesWithInstagramCount);
  const metaSubscriptionSummary = useSelector(selectMetaSubscriptionSummary);

  // State management
  const [showWelcomeBanner, setShowWelcomeBanner] = useState(true);
  const [success, setSuccess] = useState(null);

  // Clear errors on component mount
  useEffect(() => {
    dispatch(clearError());
    dispatch(resetConnectionStatus());
  }, [dispatch]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Integrations</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Connect your social media platforms and manage your accounts
          </p>
        </div>
      </div>
  
      {/* Welcome Banner */}
      {showWelcomeBanner && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100">
                Welcome to Integrations! 🚀
              </h3>
              <p className="text-blue-700 dark:text-blue-300 mt-1">
                Connect your Facebook Pages and Instagram Business accounts to start managing your social media presence.
              </p>
            </div>
              <button
                onClick={() => setShowWelcomeBanner(false)}
              className="text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-200"
              >
              <XMarkIcon className="h-5 w-5" />
              </button>
          </div>
        </motion.div>
      )}

      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4"
        >
          <div className="flex items-center">
            <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
            <span className="text-green-800 dark:text-green-200">{success}</span>
          </div>
        </motion.div>
      )}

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

      {/* Meta Connection Processing Status */}
      {metaLoading && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
        >
          <div className="flex items-center">
            <ArrowPathIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 animate-spin" />
            <span className="text-blue-800 dark:text-blue-200">Connecting to Meta API...</span>
          </div>
        </motion.div>
      )}

      {/* Facebook Login for Business */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mr-4">
            <span className="text-white text-xl font-bold">📘</span>
          </div>
          <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              Facebook Login for Business
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Connect your Facebook Pages and Instagram Business accounts
            </p>
          </div>
            </div>

        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mb-6">
          <div className="flex items-start">
            <InformationCircleIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 mt-0.5" />
            <div className="text-sm text-blue-800 dark:text-blue-200">
              <p className="font-medium mb-1">What this integration provides:</p>
              <ul className="space-y-1 list-disc list-inside">
                <li>Access to all your Facebook Pages</li>
                <li>Instagram Business accounts connected to those pages</li>
                <li>Follower counts and engagement metrics</li>
                <li>Access tokens for API integration</li>
                <li>Real-time data synchronization</li>
              </ul>
            </div>
          </div>
        </div>

        <FacebookLoginForBusiness />
      </div>

      {/* Connection Status */}
      {metaConnectionStatus === 'connected' && lastConnectedAccount && (
          <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <CheckCircleIcon className="h-6 w-6 text-green-600 dark:text-green-400 mr-2" />
              <h3 className="text-lg font-semibold text-green-800 dark:text-green-200">
                Meta Account Connected Successfully!
              </h3>
            </div>
            <button
              onClick={() => window.location.href = '/meta-dashboard'}
              className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors text-sm font-medium"
            >
              View Meta Dashboard
            </button>
          </div>
          <div className="text-green-700 dark:text-green-300">
            <p>Your Facebook Pages and Instagram Business accounts are now connected and ready to use.</p>
            <p className="mt-2 text-sm">
              You can now access your social media data and manage your content through our platform.
            </p>
            </div>
          </motion.div>
        )}

      {/* Coming Soon Section */}
      <div className="bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <div className="w-12 h-12 bg-gray-400 rounded-lg flex items-center justify-center mr-4">
            <span className="text-white text-xl font-bold">🔮</span>
                        </div>
                      <div>
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
              More Integrations Coming Soon
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              We're working on adding support for more platforms
                        </p>
                      </div>
                    </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="text-2xl mb-2">📷</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">Instagram</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Coming Soon</div>
                        </div>
          <div className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="text-2xl mb-2">🔍</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">Google Ads</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Coming Soon</div>
                        </div>
          <div className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="text-2xl mb-2">🎵</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">TikTok</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Coming Soon</div>
                      </div>
          <div className="text-center p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600">
            <div className="text-2xl mb-2">💼</div>
            <div className="text-sm font-medium text-gray-900 dark:text-white">LinkedIn</div>
            <div className="text-xs text-gray-500 dark:text-gray-400">Coming Soon</div>
                  </div>
                </div>
              </div>
    </div>
  );
};

export default IntegrationsPage;
