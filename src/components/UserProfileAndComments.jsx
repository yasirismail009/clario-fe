import { 
  ChatBubbleLeftIcon, 
  HeartIcon, 
  TrashIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const UserProfileAndComments = () => {
  const comments = [
    {
      id: 1,
      name: 'Cody Fisher',
      avatar: 'CF',
      comment: 'The Color Palette Used In This Design Is Visually...',
      time: '2 hours ago'
    },
    {
      id: 2,
      name: 'Esther Howard',
      avatar: 'EH',
      comment: 'The Layout Of This Interface is Intuitive And Makes It Easy For Users To Navigate...',
      time: '4 hours ago'
    },
    {
      id: 3,
      name: 'Guy Hawkins',
      avatar: 'GH',
      comment: 'The Layout Of This Interface Is Intuitive And Makes It Easy For Users To...',
      time: '6 hours ago'
    }
  ];

  return (
    <div className="space-y-6">
      {/* User Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">M</span>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Merlin</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400">@Ginny.J</p>
          </div>
        </div>

        <div className="flex items-center space-x-4 mb-4">
          <div className="flex -space-x-2">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center"
              >
                <span className="text-xs text-gray-600 dark:text-gray-400">U</span>
              </div>
            ))}
            <div className="w-8 h-8 bg-purple-100 dark:bg-purple-900 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center">
              <span className="text-xs text-purple-600 dark:text-purple-400 font-medium">+56</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">4,815</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Follower</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">125</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Post</p>
          </div>
          <div>
            <p className="text-lg font-bold text-gray-900 dark:text-white">168</p>
            <p className="text-xs text-gray-600 dark:text-gray-400">Tags</p>
          </div>
        </div>
      </div>

      {/* Comments Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Comments</h3>
        
        <div className="space-y-4">
          {comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gray-300 dark:bg-gray-600 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-xs text-gray-600 dark:text-gray-400 font-medium">
                  {comment.avatar}
                </span>
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    {comment.name}
                  </h4>
                  <span className="text-xs text-gray-500 dark:text-gray-400">
                    {comment.time}
                  </span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                  {comment.comment}
                </p>
                
                <div className="flex items-center space-x-4 mt-2">
                  <button className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                    <ChatBubbleLeftIcon className="w-3 h-3" />
                    <span>Reply</span>
                  </button>
                  <button className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                    <HeartIcon className="w-3 h-3" />
                    <span>Like</span>
                  </button>
                  <button className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors">
                    <TrashIcon className="w-3 h-3" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <button className="w-full mt-4 flex items-center justify-center space-x-2 text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors">
          <span>See All</span>
          <ArrowRightIcon className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default UserProfileAndComments;
