import { useState } from 'react';

const EnvironmentChecker = () => {
  const [envStatus, setEnvStatus] = useState({
    VITE_META_APP_ID: import.meta.env.VITE_META_APP_ID || 'NOT_SET',
    VITE_META_APP_SECRET: import.meta.env.VITE_META_APP_SECRET ? 'SET' : 'NOT_SET',
    VITE_GOOGLE_CLIENT_ID: import.meta.env.VITE_GOOGLE_CLIENT_ID || 'NOT_SET',
    VITE_TIKTOK_CLIENT_ID: import.meta.env.VITE_TIKTOK_CLIENT_ID || 'NOT_SET',
    VITE_SHOPIFY_CLIENT_ID: import.meta.env.VITE_SHOPIFY_CLIENT_ID || 'NOT_SET',
    VITE_LINKEDIN_CLIENT_ID: import.meta.env.VITE_LINKEDIN_CLIENT_ID || 'NOT_SET',
    VITE_APPLE_CLIENT_ID: import.meta.env.VITE_APPLE_CLIENT_ID || 'NOT_SET'
  });

  const getStatusColor = (value) => {
    if (value === 'NOT_SET') return 'text-red-600 dark:text-red-400';
    if (value === 'SET') return 'text-green-600 dark:text-green-400';
    return 'text-yellow-600 dark:text-yellow-400';
  };

  const getStatusIcon = (value) => {
    if (value === 'NOT_SET') return '❌';
    if (value === 'SET') return '✅';
    return '⚠️';
  };

  return (
    <div className="p-4 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Environment Variables Status
      </h3>
      
      <div className="space-y-3">
        {Object.entries(envStatus).map(([key, value]) => (
          <div key={key} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
            <div className="flex items-center space-x-2">
              <span className="text-lg">{getStatusIcon(value)}</span>
              <span className="font-mono text-sm text-gray-700 dark:text-gray-300">{key}</span>
            </div>
            <span className={`font-mono text-sm ${getStatusColor(value)}`}>
              {value === 'SET' ? 'SET' : value}
            </span>
          </div>
        ))}
      </div>

      <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
        <h4 className="font-medium text-yellow-900 dark:text-yellow-100 mb-2">
          Setup Instructions
        </h4>
        <ol className="text-sm text-yellow-800 dark:text-yellow-200 space-y-1 list-decimal list-inside">
          <li>Create a <code className="bg-yellow-100 dark:bg-yellow-800 px-1 rounded">.env</code> file in your project root</li>
          <li>Add your environment variables (see example below)</li>
          <li>Restart your development server</li>
          <li>For Instagram: Make sure your Meta app has Instagram Basic Display product added</li>
        </ol>
        
        <div className="mt-3">
          <h5 className="font-medium text-yellow-900 dark:text-yellow-100 mb-1">Example .env file:</h5>
          <pre className="text-xs bg-yellow-100 dark:bg-yellow-800 p-2 rounded overflow-x-auto">
{`# Meta Business Suite Configuration
VITE_META_APP_ID=your_meta_app_id_here
VITE_META_APP_SECRET=your_meta_app_secret_here

# Other platform configurations (optional)
VITE_GOOGLE_CLIENT_ID=your_google_client_id_here
VITE_TIKTOK_CLIENT_ID=your_tiktok_client_id_here
VITE_SHOPIFY_CLIENT_ID=your_shopify_client_id_here
VITE_LINKEDIN_CLIENT_ID=your_linkedin_client_id_here
VITE_APPLE_CLIENT_ID=your_apple_client_id_here`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default EnvironmentChecker;
