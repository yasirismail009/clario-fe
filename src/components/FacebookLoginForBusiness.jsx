import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  ArrowPathIcon,
  InformationCircleIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';
import {
  constructFacebookLoginForBusinessURL,
  isFacebookLoginForBusinessRedirect,
  completeFacebookLoginForBusinessFlow,
  validateFacebookLoginForBusinessSetup,
  formatInstagramDataForDisplay,
  formatPageDataForDisplay,
  testInstagramDataFetching
} from '../utils/facebookLoginForBusinessUtils';
import {
  selectMetaConnections,
  selectMetaLoading,
  selectMetaError,
  selectMetaConnectionStatus,
  selectMetaPages,
  selectMetaInstagramAccounts,
  selectMetaUserProfile,
  selectMetaUserToken,
  selectMetaTotalPages,
  selectMetaPagesWithInstagramCount,
  selectMetaSubscriptionSummary,
  fetchMetaConnections,
  clearError,
  resetConnectionStatus
} from '../store/slices/metaSlice';

const FacebookLoginForBusiness = () => {
  const dispatch = useDispatch();
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showTokens, setShowTokens] = useState(false);
  const [validation, setValidation] = useState(null);

  // Redux selectors
  const metaConnections = useSelector(selectMetaConnections);
  const metaLoading = useSelector(selectMetaLoading);
  const metaError = useSelector(selectMetaError);
  const metaConnectionStatus = useSelector(selectMetaConnectionStatus);
  const metaPages = useSelector(selectMetaPages);
  const metaInstagramAccounts = useSelector(selectMetaInstagramAccounts);
  const metaUserProfile = useSelector(selectMetaUserProfile);
  const metaUserToken = useSelector(selectMetaUserToken);
  const metaTotalPages = useSelector(selectMetaTotalPages);
  const metaPagesWithInstagramCount = useSelector(selectMetaPagesWithInstagramCount);
  const metaSubscriptionSummary = useSelector(selectMetaSubscriptionSummary);

  // Check if we have connection data
  const hasConnectionData = metaPages && metaPages.length > 0;

  // Validate setup on component mount
  useEffect(() => {
    const setupValidation = validateFacebookLoginForBusinessSetup();
    setValidation(setupValidation);
  }, []);

  // Fetch connections on component mount
  useEffect(() => {
    dispatch(fetchMetaConnections());
  }, [dispatch]);

  // Check for Facebook Login for Business redirect on component mount
  useEffect(() => {
    const handleRedirect = async () => {
      if (isFacebookLoginForBusinessRedirect(window.location.href)) {
        setIsProcessing(true);
        setError(null);
        
        try {
          console.log('=== FACEBOOK LOGIN FOR BUSINESS REDIRECT DETECTED ===');
          
          const data = await completeFacebookLoginForBusinessFlow(window.location.href, dispatch);
          setSuccess('Facebook Login for Business completed successfully!');
          
          // Refresh connections data
          dispatch(fetchMetaConnections());
          
          // Clean up URL
          window.history.replaceState({}, document.title, window.location.pathname);
          
        } catch (err) {
          console.error('Error processing Facebook Login for Business redirect:', err);
          setError(err.message || 'Failed to process Facebook Login for Business redirect');
        } finally {
          setIsProcessing(false);
        }
      }
    };

    handleRedirect();
  }, [dispatch]);

  const handleFacebookLogin = () => {
    const loginUrl = constructFacebookLoginForBusinessURL();
    console.log('Redirecting to Facebook Login for Business:', loginUrl);
    window.location.href = loginUrl;
  };

  const clearData = () => {
    setSuccess(null);
    setError(null);
    dispatch(clearError());
    dispatch(resetConnectionStatus());
  };

  const testInstagramData = async () => {
    try {
      await testInstagramDataFetching();
    } catch (error) {
      console.error('Error testing Instagram data:', error);
    }
  };

  if (validation && !validation.isValid) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
        <div className="flex items-center mb-4">
          <ExclamationTriangleIcon className="h-6 w-6 text-red-600 dark:text-red-400 mr-2" />
          <h3 className="text-lg font-semibold text-red-800 dark:text-red-200">
            Facebook Login for Business Setup Issues
          </h3>
        </div>
        
        <div className="space-y-2">
          {validation.issues.map((issue, index) => (
            <p key={index} className="text-red-700 dark:text-red-300 text-sm">
              • {issue}
            </p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Success Message */}
      {success && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400 mr-2" />
              <span className="text-green-800 dark:text-green-200">{success}</span>
            </div>
            <button
              onClick={() => setSuccess(null)}
              className="text-green-500 hover:text-green-700 dark:text-green-400 dark:hover:text-green-200"
            >
              <ExclamationTriangleIcon className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Error Message */}
      {(metaError || error) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <ExclamationTriangleIcon className="h-5 w-5 text-red-600 dark:text-red-400 mr-2" />
              <span className="text-red-800 dark:text-red-200">{metaError || error}</span>
            </div>
            <button
              onClick={() => {
                setError(null);
                dispatch(clearError());
              }}
              className="text-red-500 hover:text-red-700 dark:text-red-400 dark:hover:text-red-200"
            >
              <ExclamationTriangleIcon className="h-5 w-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* Meta Connection Processing Status */}
      {(metaLoading || isProcessing) && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4"
        >
          <div className="flex items-center">
            <ArrowPathIcon className="h-5 w-5 text-blue-600 dark:text-blue-400 mr-2 animate-spin" />
            <span className="text-blue-800 dark:text-blue-200">
              {isProcessing ? 'Connecting to Meta API...' : 'Loading connection data...'}
            </span>
          </div>
        </motion.div>
      )}

      {/* Connection Data Display */}
      {hasConnectionData && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <CheckCircleIcon className="h-6 w-6 text-green-600 dark:text-green-400 mr-2" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Meta Account Connected
              </h3>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowTokens(!showTokens)}
                className="flex items-center px-3 py-1 text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
              >
                {showTokens ? (
                  <>
                    <EyeSlashIcon className="w-4 h-4 mr-1" />
                    Hide Tokens
                  </>
                ) : (
                  <>
                    <EyeIcon className="w-4 h-4 mr-1" />
                    Show Tokens
                  </>
                )}
              </button>
              <button
                onClick={clearData}
                className="px-3 py-1 text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200"
              >
                Clear Data
              </button>
            </div>
          </div>

          {/* Connection Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">{metaTotalPages}</div>
              <div className="text-sm text-blue-800 dark:text-blue-200">Total Pages</div>
            </div>
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-green-600 dark:text-green-400">{metaPagesWithInstagramCount}</div>
              <div className="text-sm text-green-800 dark:text-green-200">Pages with Instagram</div>
            </div>
            <div className="bg-purple-50 dark:bg-purple-900/20 border border-purple-200 dark:border-purple-800 rounded-lg p-4">
              <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">{metaInstagramAccounts?.length || 0}</div>
              <div className="text-sm text-purple-800 dark:text-purple-200">Instagram Accounts</div>
            </div>
          </div>

          {/* User Profile */}
          {metaUserProfile && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">User Profile</h4>
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                <div className="flex items-center space-x-3">
                  {metaUserProfile.picture && (
                    <img 
                      src={metaUserProfile.picture.data.url} 
                      alt={metaUserProfile.name}
                      className="w-10 h-10 rounded-full"
                    />
                  )}
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{metaUserProfile.name}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">ID: {metaUserProfile.id}</p>
                    {metaUserProfile.email && (
                      <p className="text-sm text-gray-600 dark:text-gray-400">{metaUserProfile.email}</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* User Tokens */}
          {metaUserToken && showTokens && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 dark:text-white mb-2">Access Tokens</h4>
              <div className="space-y-3">
                {/* Short-lived Token */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Short-lived Token
                  </label>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                    <code className="text-xs text-gray-700 dark:text-gray-300 font-mono">
                      {showTokens 
                        ? metaUserToken.short_lived_token 
                        : `${metaUserToken.short_lived_token.substring(0, 20)}...`
                      }
                    </code>
                  </div>
                </div>
                
                {/* Long-lived Token */}
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Long-lived Token
                  </label>
                  <div className="bg-gray-50 dark:bg-gray-700 rounded p-2">
                    <code className="text-xs text-gray-700 dark:text-gray-300 font-mono">
                      {showTokens 
                        ? metaUserToken.long_lived_token 
                        : `${metaUserToken.long_lived_token.substring(0, 20)}...`
                      }
                    </code>
                  </div>
                </div>
                
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  Expires in: {metaUserToken.expires_in}s
                </div>
              </div>
            </div>
          )}

          {/* Facebook Pages */}
          {metaPages && metaPages.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                Facebook Pages ({metaPages.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {metaPages.map((page) => (
                  <div key={page.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-medium text-gray-900 dark:text-white text-sm truncate">
                        {page.name}
                      </h5>
                      {page.additional_data?.instagram_business_account && (
                        <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-200 px-1 py-0.5 rounded">
                          IG
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      ID: {page.id}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Category: {page.category}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Followers: {page.followers_count}
                    </div>
                    {page.additional_data?.instagram_business_account && (
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        Instagram: {page.additional_data.instagram_business_account.id}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Instagram Accounts */}
          {metaInstagramAccounts && metaInstagramAccounts.length > 0 && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">
                Instagram Business Accounts ({metaInstagramAccounts.length})
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                {metaInstagramAccounts.map((account) => (
                  <div key={account.id} className="border border-gray-200 dark:border-gray-600 rounded-lg p-3">
                    <div className="flex items-center space-x-3 mb-2">
                      {account.profile_picture_url && (
                        <img 
                          src={account.profile_picture_url} 
                          alt={account.name}
                          className="w-8 h-8 rounded-full"
                        />
                      )}
                      <div>
                        <h5 className="font-medium text-gray-900 dark:text-white text-sm">
                          {account.name}
                        </h5>
                        <p className="text-xs text-gray-600 dark:text-gray-400">
                          @{account.username}
                        </p>
                      </div>
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      ID: {account.id}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Followers: {account.followers_count}
                    </div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">
                      Media: {account.media_count}
                    </div>
                    {account.associated_page && (
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        Page: {account.associated_page.name}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Subscription Summary */}
          {metaSubscriptionSummary && (
            <div className="mb-6">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Subscription Summary</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{metaSubscriptionSummary.active_pages || 0}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Active Pages</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{metaSubscriptionSummary.inactive_pages || 0}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Inactive Pages</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{metaSubscriptionSummary.active_instagram || 0}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Active Instagram</div>
                </div>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-3">
                  <div className="text-lg font-bold text-gray-900 dark:text-white">{metaSubscriptionSummary.inactive_instagram || 0}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Inactive Instagram</div>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* Login Button - Only show if no connection data */}
      {!hasConnectionData && !metaLoading && !isProcessing && (
        <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
          <div className="text-center">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Connect Facebook Pages & Instagram
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Click the button below to start the Facebook Login for Business flow. 
              This will connect your Facebook account and retrieve all your pages and Instagram business accounts.
            </p>
            
            <button
              onClick={handleFacebookLogin}
              disabled={isProcessing}
              className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium rounded-lg transition-colors"
            >
              <span className="text-xl mr-2">📘</span>
              Connect with Facebook Login for Business
            </button>
            
            <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
              This will redirect you to Facebook to complete the authentication process.
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FacebookLoginForBusiness;
