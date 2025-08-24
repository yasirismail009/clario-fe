import { ArrowRightIcon } from '@heroicons/react/24/outline';

const TopPosts = () => {
  const topPosts = [
    {
      id: 1,
      rabbit: '🐰',
      color: 'blue',
      description: 'White rabbit in blue hoodie and headphones'
    },
    {
      id: 2,
      rabbit: '🐰',
      color: 'orange',
      description: 'Orange rabbit in orange hoodie and headphones'
    }
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Posts</h3>
        <button className="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 font-medium transition-colors">
          See All
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {topPosts.map((post) => (
          <div
            key={post.id}
            className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-800 rounded-lg flex items-center justify-center hover:shadow-lg transition-shadow cursor-pointer"
          >
            <div className="text-center">
              <div className="text-4xl mb-2">🐰</div>
              <div className="text-xs text-gray-600 dark:text-gray-400 text-center px-2">
                {post.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopPosts;
