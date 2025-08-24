import { 
  UserPlusIcon, 
  UsersIcon, 
  HeartIcon, 
  ChatBubbleLeftIcon,
  ArrowUpIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';

const MetricsCards = () => {
  const metrics = [
    {
      title: 'Weekly Follower',
      value: '4,815',
      change: '+14.7%',
      isPositive: true,
      icon: UserPlusIcon,
      iconColor: 'bg-purple-100 dark:bg-purple-900',
      iconTextColor: 'text-purple-600 dark:text-purple-400'
    },
    {
      title: 'Weekly Following',
      value: '2,658',
      change: '+56.2%',
      isPositive: true,
      icon: UsersIcon,
      iconColor: 'bg-blue-100 dark:bg-blue-900',
      iconTextColor: 'text-blue-600 dark:text-blue-400'
    },
    {
      title: 'Weekly Like',
      value: '1,235',
      change: '-5.8%',
      isPositive: false,
      icon: HeartIcon,
      iconColor: 'bg-green-100 dark:bg-green-900',
      iconTextColor: 'text-green-600 dark:text-green-400'
    },
    {
      title: 'Weekly Comment',
      value: '3,542',
      change: '+12.5%',
      isPositive: true,
      icon: ChatBubbleLeftIcon,
      iconColor: 'bg-orange-100 dark:bg-orange-900',
      iconTextColor: 'text-orange-600 dark:text-orange-400'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {metrics.map((metric, index) => (
        <div
          key={index}
          className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center justify-between">
            <div className={`p-3 rounded-lg ${metric.iconColor}`}>
              <metric.icon className={`w-6 h-6 ${metric.iconTextColor}`} />
            </div>
            <div className="flex items-center space-x-1">
              {metric.isPositive ? (
                <ArrowUpIcon className="w-4 h-4 text-green-500" />
              ) : (
                <ArrowDownIcon className="w-4 h-4 text-red-500" />
              )}
              <span className={`text-sm font-medium ${
                metric.isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>
                {metric.change}
              </span>
            </div>
          </div>
          
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">
              {metric.title}
            </h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">
              {metric.value}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default MetricsCards;
