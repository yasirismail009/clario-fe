import { CalendarIcon } from '@heroicons/react/24/outline';

const RecentPostsTable = () => {
  const posts = [
    {
      id: 1,
      image: '🐰',
      color: 'white',
      hat: 'red',
      createDate: '15 Jun 2024',
      likes: 1578,
      comments: 132,
      shares: 3664
    },
    {
      id: 2,
      image: '🐰',
      color: 'pink',
      createDate: '17 May 2024',
      likes: 1673,
      comments: 253,
      shares: 753
    },
    {
      id: 3,
      image: '🐰',
      color: 'green',
      createDate: '27 Feb 2024',
      likes: 1245,
      comments: 136,
      shares: 6326
    },
    {
      id: 4,
      image: '🐰',
      color: 'brown',
      createDate: '14 Sep 2024',
      likes: 1754,
      comments: 122,
      shares: 2135
    }
  ];

  const getRabbitStyle = (color, hat) => {
    const baseStyle = "text-2xl";
    if (hat === 'red') {
      return `${baseStyle} bg-red-100 dark:bg-red-900 p-2 rounded-lg`;
    }
    return `${baseStyle} bg-${color}-100 dark:bg-${color}-900 p-2 rounded-lg`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Posts</h3>
        <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
          <CalendarIcon className="w-4 h-4" />
          <span>26 Sep 2024</span>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-200 dark:border-gray-700">
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                Post Image
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                Create Date
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                Like
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                Comment
              </th>
              <th className="text-left py-3 px-4 text-sm font-medium text-gray-600 dark:text-gray-400">
                Share
              </th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post) => (
              <tr key={post.id} className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="py-3 px-4">
                  <div className={getRabbitStyle(post.color, post.hat)}>
                    {post.image}
                  </div>
                </td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                  {post.createDate}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                  {post.likes.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                  {post.comments.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-sm text-gray-900 dark:text-white">
                  {post.shares.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RecentPostsTable;
