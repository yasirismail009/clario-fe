import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  ArrowLeftIcon,
  EyeIcon,
  HeartIcon,
  ChatBubbleLeftIcon,
  ShareIcon,
  CalendarIcon,
  ClockIcon,
  GlobeAltIcon,
  PhotoIcon,
  VideoCameraIcon,
  DocumentTextIcon,
  LinkIcon,
  ChartBarIcon,
  CogIcon,
  PlusIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';
import { 
  selectMetaPages,
  selectMetaConnections,
  selectMetaLoading,
  selectMetaError,
  selectPagePosts,
  selectPostsLoading,
  selectPostsError,
  fetchPagePosts
} from '../store/slices/metaSlice';

const MetaPageDetail = () => {
  const { pageId } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // Meta slice selectors
  const metaPages = useSelector(selectMetaPages);
  const metaConnections = useSelector(selectMetaConnections);
  const metaLoading = useSelector(selectMetaLoading);
  const metaError = useSelector(selectMetaError);
  const pagePosts = useSelector(state => selectPagePosts(state, pageId));
  const postsLoading = useSelector(selectPostsLoading);
  const postsError = useSelector(selectPostsError);

  // State management
  const [activeTab, setActiveTab] = useState('posts');
  const [selectedPost, setSelectedPost] = useState(null);

  // Find the specific page
  const page = metaPages?.find(p => p.id === pageId);

  // Fetch page posts when component mounts or pageId changes
  useEffect(() => {
    if (pageId && page) {
      console.log('Fetching posts for page:', pageId);
      dispatch(fetchPagePosts(pageId));
    }
  }, [dispatch, pageId, page]);

  // Log when posts are loaded
  useEffect(() => {
    if (pagePosts.length > 0) {
      console.log('Posts loaded for page', pageId, ':', pagePosts);
      console.log('Sample post structure:', pagePosts[0]);
      console.log('Posts with images:', pagePosts.filter(post => post.full_picture).length);
      console.log('Posts with messages:', pagePosts.filter(post => post.message).length);
      console.log('Posts with hashtags:', pagePosts.filter(post => post.message_tags && post.message_tags.length > 0).length);
      
      // Log engagement metrics
      const totalLikes = pagePosts.reduce((sum, post) => sum + (post.reactions?.summary?.total_count || 0), 0);
      const totalComments = pagePosts.reduce((sum, post) => sum + (post.comments?.summary?.total_count || 0), 0);
      const totalShares = pagePosts.reduce((sum, post) => sum + (post.shares?.count || 0), 0);
      
      console.log('Engagement Summary:');
      console.log('- Total Likes:', totalLikes);
      console.log('- Total Comments:', totalComments);
      console.log('- Total Shares:', totalShares);
      
      // Log sample engagement data
      const samplePost = pagePosts[0];
      if (samplePost) {
        console.log('Sample post engagement data:', {
          likes: samplePost.reactions?.summary?.total_count || 0,
          comments: samplePost.comments?.summary?.total_count || 0,
          shares: samplePost.shares?.count || 0,
          hashtags: samplePost.message_tags?.length || 0
        });
      }
    }
  }, [pagePosts, pageId]);

  // Use real posts data from API
  const posts = pagePosts || [];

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

  const getPostTypeIcon = (type) => {
    // Determine post type based on available data
    if (type) {
      switch (type) {
        case 'photo': return <PhotoIcon className="h-5 w-5 text-blue-600" />;
        case 'video': return <VideoCameraIcon className="h-5 w-5 text-red-600" />;
        case 'text': return <DocumentTextIcon className="h-5 w-5 text-green-600" />;
        case 'link': return <LinkIcon className="h-5 w-5 text-purple-600" />;
        default: return <DocumentTextIcon className="h-5 w-5 text-gray-600" />;
      }
    }
    // Default icon based on content
    return <DocumentTextIcon className="h-5 w-5 text-gray-600" />;
  };

  const getPostType = (post) => {
    // Determine post type based on available data
    if (post.full_picture && post.message) return 'photo';
    if (post.message && post.message.includes('http')) return 'link';
    if (post.full_picture) return 'photo';
    if (post.message) return 'text';
    return 'text';
  };

  const formatPostContent = (message) => {
    if (!message) return '';
    // Convert hashtags to clickable links
    return message.replace(/#(\w+)/g, '<span class="text-blue-600 dark:text-blue-400 font-medium">#$1</span>');
  };

  const tabs = [
    { id: 'posts', name: 'Posts', icon: DocumentTextIcon },
    { id: 'analytics', name: 'Analytics', icon: ChartBarIcon },
    { id: 'settings', name: 'Settings', icon: CogIcon }
  ];

  if (!page) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/meta-dashboard')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Meta Dashboard</span>
          </button>
        </div>
        <div className="text-center py-12">
          <ExclamationTriangleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Page Not Found</h2>
          <p className="text-gray-600 dark:text-gray-400">The requested Facebook page could not be found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate('/meta-dashboard')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Meta Dashboard</span>
          </button>
        </div>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => window.open(`https://facebook.com/${page.id}`, '_blank')}
            className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
          >
            <GlobeAltIcon className="h-4 w-4" />
            <span>View on Facebook</span>
          </button>
          <button
            onClick={() => window.open(`https://business.facebook.com/overview?tab=page_insights&page_id=${page.id}`, '_blank')}
            className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <ChartBarIcon className="h-4 w-4" />
            <span>Business Manager</span>
          </button>
        </div>
      </div>

      {/* Page Info Card */}
      <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <div className="flex items-start space-x-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-sm">
            <span className="text-white text-2xl">📘</span>
          </div>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{page.name}</h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">{page.category || 'Business Page'}</p>
            <div className="flex items-center space-x-6 mt-3">
              <div className="flex items-center space-x-2">
                <EyeIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {page.fan_count ? `${formatNumber(page.fan_count)} followers` : 'No data'}
                </span>
              </div>
              <div className="flex items-center space-x-2">
                <CalendarIcon className="h-4 w-4 text-gray-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  Page ID: {page.id}
                </span>
              </div>
              {page.instagram_business_account && (
                <div className="flex items-center space-x-2">
                  <PhotoIcon className="h-4 w-4 text-purple-500" />
                  <span className="text-sm text-purple-600 dark:text-purple-400 font-medium">
                    Connected to Instagram
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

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
        {activeTab === 'posts' && (
          <div className="space-y-6">
            {/* Posts Header */}
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Posts</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  Manage and analyze your page content
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => dispatch(fetchPagePosts(pageId))}
                  disabled={postsLoading}
                  className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg transition-colors disabled:opacity-50"
                >
                  <ArrowPathIcon className={`h-4 w-4 ${postsLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh</span>
                </button>
                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                  <PlusIcon className="h-4 w-4" />
                  <span>Create Post</span>
                </button>
              </div>
            </div>

            {/* Posts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {postsLoading ? (
                <div className="col-span-full text-center py-12">
                  <svg className="animate-spin h-8 w-8 text-blue-600 mx-auto" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <p className="text-gray-600 dark:text-gray-400 mt-4">Loading posts...</p>
                </div>
              ) : postsError ? (
                <div className="col-span-full text-center py-12">
                  <ExclamationTriangleIcon className="h-12 w-12 text-red-500 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Error Loading Posts</h2>
                  <p className="text-gray-600 dark:text-gray-400 mb-4">Failed to fetch posts for this page. Please try again later.</p>
                  <button
                    onClick={() => dispatch(fetchPagePosts(pageId))}
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              ) : posts.length === 0 ? (
                <div className="col-span-full text-center py-12">
                  <InformationCircleIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Posts Yet</h2>
                  <p className="text-gray-600 dark:text-gray-400">This page has no posts yet. Be the first to create one!</p>
                </div>
              ) : (
                posts.map((post) => (
                  <div key={post.id} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    {/* Post Header */}
                    <div className="p-4 border-b border-gray-200 dark:border-gray-700">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          {getPostTypeIcon(getPostType(post))}
                          <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                            {getPostType(post)} Post
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {post.id ? `ID: ${post.id.split('_')[1] || post.id}` : 'N/A'}
                        </span>
                      </div>
                    </div>

                    {/* Post Content */}
                    <div className="p-4">
                      {post.message && (
                        <div 
                          className="text-gray-900 dark:text-white mb-4 line-clamp-3"
                          dangerouslySetInnerHTML={{ __html: formatPostContent(post.message) }}
                        />
                      )}

                      {/* Post Media */}
                      {post.full_picture && (
                        <div className="mb-4">
                          <img 
                            src={post.full_picture} 
                            alt="Post content" 
                            className="w-full h-48 object-cover rounded-lg"
                            onError={(e) => {
                              e.target.style.display = 'none';
                            }}
                          />
                        </div>
                      )}

                      {/* Post Stats */}
                      <div className="grid grid-cols-4 gap-4 mb-4">
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-1 text-red-500">
                            <HeartIcon className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {post.reactions?.summary?.total_count || 0}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">Likes</span>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-1 text-blue-500">
                            <ChatBubbleLeftIcon className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {post.comments?.summary?.total_count || 0}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">Comments</span>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-1 text-green-500">
                            <ShareIcon className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {post.shares?.count || 0}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">Shares</span>
                        </div>
                        <div className="text-center">
                          <div className="flex items-center justify-center space-x-1 text-purple-500">
                            <ChatBubbleLeftIcon className="h-4 w-4" />
                            <span className="text-sm font-semibold">
                              {post.message_tags ? post.message_tags.length : 0}
                            </span>
                          </div>
                          <span className="text-xs text-gray-500 dark:text-gray-400">Hashtags</span>
                        </div>
                      </div>

                      {/* Post Actions */}
                      <div className="flex items-center justify-between pt-3 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => setSelectedPost(post)}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium"
                        >
                          View Details
                        </button>
                        <div className="flex items-center space-x-2">
                          <button 
                            onClick={() => window.open(`https://facebook.com/${post.id}`, '_blank')}
                            className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                          >
                            View on Facebook
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Page Analytics</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatNumber(page.fan_count || 0)}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Followers</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatNumber(posts.reduce((sum, post) => {
                      return sum + (post.reactions?.summary?.total_count || 0);
                    }, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Likes</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatNumber(posts.reduce((sum, post) => {
                      return sum + (post.comments?.summary?.total_count || 0);
                    }, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Comments</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatNumber(posts.reduce((sum, post) => {
                      return sum + (post.shares?.count || 0);
                    }, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Shares</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {formatNumber(posts.reduce((sum, post) => {
                      return sum + (post.message_tags ? post.message_tags.length : 0);
                    }, 0))}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Hashtags</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {posts.filter(post => post.full_picture).length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Posts with Images</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {posts.filter(post => post.message).length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Posts with Messages</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {posts.length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Total Posts</div>
                </div>
                <div className="text-center p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="text-2xl font-bold text-gray-900 dark:text-white">
                    {posts.filter(post => post.message && post.message.includes('http')).length}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">Posts with Links</div>
                </div>
              </div>
            </div>

            {/* Top Performing Posts */}
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Performing Posts</h3>
              <div className="space-y-4">
                {posts
                  .map(post => ({
                    ...post,
                    totalEngagement: (post.reactions?.summary?.total_count || 0) + 
                                    (post.comments?.summary?.total_count || 0) + 
                                    (post.shares?.count || 0)
                  }))
                  .sort((a, b) => b.totalEngagement - a.totalEngagement)
                  .slice(0, 3)
                  .map((post, index) => (
                    <div key={post.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
                          #{index + 1}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center space-x-2 mb-1">
                          {getPostTypeIcon(getPostType(post))}
                          <span className="text-sm font-medium text-gray-900 dark:text-white capitalize">
                            {getPostType(post)} Post
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {post.message || 'No message content'}
                        </p>
                      </div>
                      <div className="flex-shrink-0 text-right">
                        <div className="text-lg font-bold text-gray-900 dark:text-white">
                          {formatNumber(post.totalEngagement)}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Total Engagement</div>
                        <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500 dark:text-gray-400">
                          <span>❤️ {post.reactions?.summary?.total_count || 0}</span>
                          <span>💬 {post.comments?.summary?.total_count || 0}</span>
                          <span>📤 {post.shares?.count || 0}</span>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Page Settings</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Page Information</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Update page details and description</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    Edit
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Posting Permissions</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Manage who can post to this page</p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    Configure
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-200 dark:border-gray-600 rounded-lg">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white">Instagram Connection</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {page.instagram_business_account ? 'Connected to Instagram Business Account' : 'Not connected to Instagram'}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors">
                    {page.instagram_business_account ? 'Manage' : 'Connect'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Post Detail Modal */}
      {selectedPost && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Post Details</h3>
                <button
                  onClick={() => setSelectedPost(null)}
                  className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  ✕
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Content</h4>
                  <div 
                    className="text-gray-700 dark:text-gray-300"
                    dangerouslySetInnerHTML={{ __html: formatPostContent(selectedPost.message || 'No content available') }}
                  />
                </div>
                
                {selectedPost.full_picture && (
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Media</h4>
                    <img 
                      src={selectedPost.full_picture} 
                      alt="Post content" 
                      className="w-full rounded-lg"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />
                  </div>
                )}
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Post Information</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Post ID:</span>
                        <span className="text-sm font-medium">{selectedPost.id || 'N/A'}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Hashtags:</span>
                        <span className="text-sm font-medium">
                          {selectedPost.message_tags ? selectedPost.message_tags.length : 0}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Has Image:</span>
                        <span className="text-sm font-medium">
                          {selectedPost.full_picture ? 'Yes' : 'No'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Engagement</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Likes:</span>
                        <span className="text-sm font-medium">
                          {formatNumber(selectedPost.reactions?.summary?.total_count || 0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Comments:</span>
                        <span className="text-sm font-medium">
                          {formatNumber(selectedPost.comments?.summary?.total_count || 0)}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600 dark:text-gray-400">Shares:</span>
                        <span className="text-sm font-medium">
                          {formatNumber(selectedPost.shares?.count || 0)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium text-gray-900 dark:text-white mb-2">Content Details</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Content Type:</span>
                      <span className="text-sm font-medium">{getPostType(selectedPost)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Has Message:</span>
                      <span className="text-sm font-medium">
                        {selectedPost.message ? 'Yes' : 'No'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600 dark:text-gray-400">Message Length:</span>
                      <span className="text-sm font-medium">
                        {selectedPost.message ? selectedPost.message.length : 0} chars
                      </span>
                    </div>
                  </div>
                </div>

                {/* Hashtags Section */}
                {selectedPost.message_tags && selectedPost.message_tags.length > 0 && (
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Hashtags</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedPost.message_tags.map((tag, index) => (
                        <span 
                          key={index}
                          className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-full text-xs"
                        >
                          {tag.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MetaPageDetail;
