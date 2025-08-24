// Facebook Login for Business Utilities
// Following Facebook's official documentation for Instagram API onboarding

// Configuration
const FACEBOOK_APP_ID = import.meta.env.VITE_META_APP_ID || '442224939723604';
const REDIRECT_URI = `${window.location.origin}/integrations`;

// Facebook Login for Business URL construction
export const constructFacebookLoginForBusinessURL = () => {
  const params = new URLSearchParams({
    client_id: FACEBOOK_APP_ID,
    display: 'page',
    extras: JSON.stringify({ setup: { channel: 'IG_API_ONBOARDING' } }),
    redirect_uri: REDIRECT_URI,
    response_type: 'token',
    scope: 'instagram_basic,instagram_content_publish,instagram_manage_comments,instagram_manage_insights,pages_show_list,pages_read_engagement'
  });

  return `https://www.facebook.com/v23.0/dialog/oauth?${params.toString()}`;
};

// Check if current URL is a Facebook Login for Business redirect
export const isFacebookLoginForBusinessRedirect = (url) => {
  try {
    const urlObj = new URL(url);
    const fragment = urlObj.hash.substring(1); // Remove the # symbol
    const params = new URLSearchParams(fragment);
    
    // Check if we have the required Facebook Login for Business parameters
    // Note: long_lived_token might not always be present in the initial redirect
    return params.has('access_token') && params.has('data_access_expiration_time');
  } catch (error) {
    console.error('Error parsing Facebook Login for Business redirect URL:', error);
    return false;
  }
};

// Parse Facebook Login for Business redirect data
export const parseFacebookLoginForBusinessRedirect = (url) => {
  try {
    const urlObj = new URL(url);
    const fragment = urlObj.hash.substring(1);
    const params = new URLSearchParams(fragment);
    
    return {
      access_token: params.get('access_token'),
      long_lived_token: params.get('long_lived_token'),
      data_access_expiration_time: params.get('data_access_expiration_time'),
      expires_in: params.get('expires_in'),
      error: params.get('error'),
      error_reason: params.get('error_reason'),
      error_description: params.get('error_description')
    };
  } catch (error) {
    console.error('Error parsing Facebook Login for Business redirect:', error);
    return null;
  }
};

// Get user's pages and Instagram business accounts with maximum details
export const fetchUserPagesAndInstagramAccounts = async (userAccessToken) => {
  try {
    console.log('=== FETCHING USER PAGES AND INSTAGRAM ACCOUNTS ===');
    console.log('Using user access token:', userAccessToken ? 'Present' : 'Missing');
    
    // Try with detailed fields first
    const detailedFields = [
      'id',
      'name',
      'access_token',
      'category',
      'fan_count',
      'followers_count',
      'rating_count',
      'verification_status',
      'phone',
      'website',
      'about',
      'description',
      'picture',
      'instagram_business_account'
    ].join(',');
    
    try {
      const response = await fetch(
        `https://graph.facebook.com/v23.0/me/accounts?fields=${detailedFields}&access_token=${userAccessToken}`
      );
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Facebook Graph API Error Response:', errorText);
        throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
      }
      
      const data = await response.json();
      console.log('Facebook Graph API response (detailed):', data);
      
      return data;
    } catch (detailedError) {
      console.warn('Detailed fields failed, trying with basic fields:', detailedError.message);
      
      // Fallback to basic fields
      const basicFields = [
        'id',
        'name',
        'access_token',
        'instagram_business_account'
      ].join(',');
      
      const basicResponse = await fetch(
        `https://graph.facebook.com/v23.0/me/accounts?fields=${basicFields}&access_token=${userAccessToken}`
      );
      
      if (!basicResponse.ok) {
        const errorText = await basicResponse.text();
        console.error('Facebook Graph API Basic Error Response:', errorText);
        throw new Error(`HTTP error! status: ${basicResponse.status} - ${errorText}`);
      }
      
      const basicData = await basicResponse.json();
      console.log('Facebook Graph API response (basic):', basicData);
      
      return basicData;
    }
  } catch (error) {
    console.error('Error fetching user pages and Instagram accounts:', error);
    throw error;
  }
};

// Complete Facebook Login for Business flow
export const completeFacebookLoginForBusinessFlow = async (redirectUrl, dispatch = null) => {
  try {
    console.log('=== COMPLETING FACEBOOK LOGIN FOR BUSINESS FLOW ===');
    console.log('Redirect URL:', redirectUrl);
    
    // Parse the redirect data
    const redirectData = parseFacebookLoginForBusinessRedirect(redirectUrl);
    
    if (!redirectData) {
      throw new Error('Failed to parse Facebook Login for Business redirect data');
    }
    
    // Check for errors
    if (redirectData.error) {
      throw new Error(`Facebook Login for Business error: ${redirectData.error} - ${redirectData.error_description}`);
    }
    
    // Validate required data
    if (!redirectData.access_token) {
      throw new Error('Missing access token from Facebook Login for Business redirect');
    }
    
    console.log('Redirect data parsed successfully:', {
      hasAccessToken: !!redirectData.access_token,
      hasLongLivedToken: !!redirectData.long_lived_token,
      dataAccessExpirationTime: redirectData.data_access_expiration_time,
      expiresIn: redirectData.expires_in
    });
    
    // Step 1: Exchange short-lived token for long-lived token
    let longLivedToken = redirectData.long_lived_token;
    if (!longLivedToken) {
      console.log('Exchanging short-lived token for long-lived token...');
      const tokenExchange = await exchangeForLongLivedToken(redirectData.access_token);
      longLivedToken = tokenExchange.access_token;
    }
    
    // Step 2: Test access token permissions
    try {
      const permissions = await testAccessTokenPermissions(redirectData.access_token);
      console.log('Access token permissions:', permissions);
    } catch (permissionsError) {
      console.warn('Could not test permissions:', permissionsError.message);
    }
    
    // Step 3: Get user profile data
    const userProfileData = await getUserProfileData(redirectData.access_token);
    
    // Step 4: Fetch user's pages and Instagram accounts
    const pagesData = await fetchUserPagesAndInstagramAccounts(redirectData.access_token);
    
    // Process the pages data
    const processedData = {
      user_profile: userProfileData,
      user_token: {
        short_lived_token: redirectData.access_token,
        long_lived_token: longLivedToken,
        expires_in: redirectData.expires_in,
        data_access_expiration_time: redirectData.data_access_expiration_time
      },
      pages: pagesData.data || [],
      pages_with_instagram: [],
      total_pages: pagesData.data?.length || 0,
      pages_with_instagram_count: 0
    };
    
    // Filter pages that have Instagram business accounts and get their details
    const pagesWithInstagram = processedData.pages.filter(page => 
      page.instagram_business_account && page.instagram_business_account.id
    );
    
    // Step 5: Get Instagram account details, media, and insights for each page
    const pagesWithInstagramDetails = await Promise.all(
      pagesWithInstagram.map(async (page) => {
        console.log(`Processing Instagram for page: ${page.name} (ID: ${page.id})`);
        console.log(`Instagram Business Account ID: ${page.instagram_business_account.id}`);
        console.log(`Page Access Token: ${page.access_token.substring(0, 20)}...`);
        
        try {
          let instagramDetails = null;
          
          // Try with page access token first
          try {
            instagramDetails = await getInstagramBusinessAccountDetails(
              page.instagram_business_account.id,
              page.access_token
            );
            console.log(`✅ Successfully fetched Instagram details for page ${page.name} with page token:`, instagramDetails);
          } catch (pageTokenError) {
            console.warn(`Page token failed for ${page.name}, trying with user token:`, pageTokenError.message);
            
            // Fallback to user access token
            try {
              instagramDetails = await getInstagramBusinessAccountDetails(
                page.instagram_business_account.id,
                redirectData.access_token
              );
              console.log(`✅ Successfully fetched Instagram details for page ${page.name} with user token:`, instagramDetails);
            } catch (userTokenError) {
              console.error(`Both page token and user token failed for ${page.name}:`, userTokenError.message);
              throw userTokenError;
            }
          }
          
          // Get Instagram followers count
          let followersCount = null;
          try {
            followersCount = await getInstagramFollowersCount(
              page.instagram_business_account.id,
              page.access_token
            );
            console.log(`✅ Successfully fetched Instagram followers count for page ${page.name}:`, followersCount);
          } catch (followersError) {
            console.warn(`Page token failed for followers count on ${page.name}, trying with user token:`, followersError.message);
            try {
              followersCount = await getInstagramFollowersCount(
                page.instagram_business_account.id,
                redirectData.access_token
              );
              console.log(`✅ Successfully fetched Instagram followers count for page ${page.name} with user token:`, followersCount);
            } catch (userFollowersError) {
              console.error(`❌ Error fetching Instagram followers count for page ${page.id}:`, userFollowersError);
            }
          }
          
          // Get Instagram media count
          let mediaCount = null;
          try {
            mediaCount = await getInstagramMediaCount(
              page.instagram_business_account.id,
              page.access_token
            );
            console.log(`✅ Successfully fetched Instagram media count for page ${page.name}:`, mediaCount);
          } catch (mediaCountError) {
            console.warn(`Page token failed for media count on ${page.name}, trying with user token:`, mediaCountError.message);
            try {
              mediaCount = await getInstagramMediaCount(
                page.instagram_business_account.id,
                redirectData.access_token
              );
              console.log(`✅ Successfully fetched Instagram media count for page ${page.name} with user token:`, mediaCount);
            } catch (userMediaCountError) {
              console.error(`❌ Error fetching Instagram media count for page ${page.id}:`, userMediaCountError);
            }
          }
          

          

          
          return {
            ...page,
            instagram_details: {
              ...instagramDetails,
              followers_count: followersCount?.followers_count || instagramDetails.followers_count || null,
              media_count: mediaCount?.media_count || instagramDetails.media_count || null
            }
          };
        } catch (error) {
          console.error(`❌ Error fetching Instagram details for page ${page.id}:`, error);
          console.error(`Error details:`, {
            pageId: page.id,
            pageName: page.name,
            instagramBusinessAccountId: page.instagram_business_account.id,
            pageAccessToken: page.access_token.substring(0, 20) + '...',
            errorMessage: error.message
          });
          
          return {
            ...page,
            instagram_details: null,
            instagram_media: null,
            instagram_insights: null
          };
        }
      })
    );
    
    processedData.pages_with_instagram = pagesWithInstagramDetails;
    processedData.pages_with_instagram_count = pagesWithInstagramDetails.length;
    
    console.log('=== FACEBOOK LOGIN FOR BUSINESS FLOW COMPLETED ===');
    console.log('Total pages:', processedData.total_pages);
    console.log('Pages with Instagram:', processedData.pages_with_instagram_count);
    console.log('Processed data:', processedData);
    
    // Log the complete data structure for easy access
    console.log('=== COMPLETE DATA STRUCTURE ===');
    console.log(JSON.stringify(processedData, null, 2));
    
    // Log Instagram accounts data in a specific format
    if (processedData.pages_with_instagram.length > 0) {
      const instagramAccountsData = processedData.pages_with_instagram.map(item => ({
        instagram_account: item.instagram_details,
        page_access_token: item.access_token,
        user_access_token: redirectData.access_token,
        long_lived_token: longLivedToken
      }));
      
      console.log('=== INSTAGRAM ACCOUNTS DATA ===');
      console.log(JSON.stringify(instagramAccountsData, null, 2));
      
      // Store in localStorage for debugging
      localStorage.setItem('instagramAccountsData', JSON.stringify(instagramAccountsData));
    }
    
    // Dispatch to Redux store if dispatch function is provided
    if (dispatch) {
      try {
        console.log('=== DISPATCHING TO REDUX STORE ===');
        console.log('Dispatching processed data as-is:', processedData);
        
        // Import and dispatch the connectMetaAccount action with the complete processed data
        const { connectMetaAccount } = await import('../store/slices/metaSlice');
        await dispatch(connectMetaAccount(processedData));
        
        console.log('✅ Successfully dispatched to Redux store');
      } catch (dispatchError) {
        console.error('❌ Error dispatching to Redux store:', dispatchError);
        // Don't throw the error, just log it so the flow continues
      }
    }
    
    // Log all pages data to see what we actually got
    console.log('=== ALL PAGES DATA ===');
    console.log('Total pages:', processedData.pages.length);
    processedData.pages.forEach((page, index) => {
      console.log(`Page ${index + 1}:`, {
        id: page.id,
        name: page.name,
        has_instagram_business_account: !!page.instagram_business_account,
        instagram_business_account_id: page.instagram_business_account?.id || 'None'
      });
    });
    
    // Log pages with Instagram to see what we're working with
    console.log('=== PAGES WITH INSTAGRAM ===');
    console.log('Pages with Instagram count:', processedData.pages_with_instagram.length);
    processedData.pages_with_instagram.forEach((page, index) => {
      console.log(`Page with Instagram ${index + 1}:`, {
        id: page.id,
        name: page.name,
        instagram_details: page.instagram_details,
        instagram_media: page.instagram_media ? `${page.instagram_media.data?.length || 0} posts` : 'No media',
        instagram_insights: page.instagram_insights ? `${page.instagram_insights.data?.length || 0} insights` : 'No insights'
      });
    });
    
    return processedData;
    
  } catch (error) {
    console.error('Error completing Facebook Login for Business flow:', error);
    throw error;
  }
};

// Log Instagram accounts data in JSON format
export const logInstagramAccountsData = (instagramAccountsData) => {
  console.log('=== INSTAGRAM ACCOUNTS DATA ===');
  console.log(JSON.stringify(instagramAccountsData, null, 2));
  
  // Also store in localStorage for debugging
  localStorage.setItem('instagramAccountsData', JSON.stringify(instagramAccountsData));
};

// Test Instagram data fetching with provided data
export const testInstagramDataFetching = async () => {
  console.log('=== TESTING INSTAGRAM DATA FETCHING ===');
  
  const testData = [
    {
      name: "Totzy",
      instagram_id: "17841459662987293",
      page_token: "EAAImQdQQo7wBPBGudVTT7OSiZAt8xQNj5RbE15tRvX9HWIxneDtapvZA7Q2wiN230shNTbH8xDXXQ5FsVOUkZCloyDfgc1r4c1CujJtY93cOZA02AXk7RRl9sZBxcxjUSbodXZCmdIoZB8hg0MfBF27gCBBCvmm36xchwZCFJRvfIcJXVplLc2snOPog5GGgndNS6wECW7PmtBAGTT0Ph8a4Bl7Nj9XZBmJwz42d6W3Y1UsRJhj5fptYhbwZDZD"
    },
    {
      name: "Bk",
      instagram_id: "17841436517805982",
      page_token: "EAAImQdQQo7wBPHHHyFad0TAOmAe6cGVvfdPX7KWvuK3Gybj3opI90jD7eBtirVJxzfdtVy7ZCQ4O6thxeIZAtHuIV1knSZBPdrY51FBhSnqqPmcc3d3Xz1f80jRSQ6he3HLRoSFinUPMtnppWAsS6d7M3VMWnPICQo7J1tfFSVu7hyzWsS3JbJTvhFCGZARE9xZBRAEAn5f9qB0s90PYESwZA7fzC6FySwiahMOwtddSQWRl6PtIbkYAZDZD"
    },
    {
      name: "Jewella",
      instagram_id: "17841443387128450",
      page_token: "EAAImQdQQo7wBPOxW9Iu7eQrAnyZAZBXsndAWFOchkjxxcKn8mgB0jfNGkcgEdE9wQ5VMEHtDBeoxN6tfoCecYhs5yPeWwMbRsVI2F3g6NoGhAg3OdvmLaa2Tj9M5GbUHQKunStfjaLQ5PqIciyyXEKUVWQa7Dq4cLdwan8qC8GH15ZAUhKtB3UBct73poUKevW3E6ShgXps0i6Ggv2zEHYhxHziWRodRyYwJcIAzxPll3jNXjhQxQZDZD"
    },
    {
      name: "Yasir Ismail",
      instagram_id: "17841444759262563",
      page_token: "EAAImQdQQo7wBPGUjvkXwovxvxpfyKFNj6n32nqpRUBhzC71eoZAsahjlw0yrGIVhVKsuVfb1ZCltY6g29WEZCdtmuiZCzW6QSJZA6DQ8nEs53088rumhSBn8uTrylrusDPIbZCSwZBL9AdxreOOw0FeIIUEuKhNlPuxmPPRp6vteuktyOK6MYcmwk51CvzTpdoYaFYmKDwLxZBGGksabkfwK2F49j0g6KIXYVL0BEAZAqCSLdxd2HSpPdz2YZD"
    }
  ];
  
  for (const page of testData) {
    console.log(`\n--- Testing ${page.name} ---`);
    console.log(`Instagram ID: ${page.instagram_id}`);
    console.log(`Page Token: ${page.page_token.substring(0, 20)}...`);
    
    try {
      // Test basic access
      const accessTest = await testInstagramBusinessAccountAccess(page.instagram_id, page.page_token);
      console.log(`✅ Access test successful for ${page.name}:`, accessTest);
      
      // Try to get details
      const details = await getInstagramBusinessAccountDetails(page.instagram_id, page.page_token);
      console.log(`✅ Details successful for ${page.name}:`, details);
      
    } catch (error) {
      console.error(`❌ Failed for ${page.name}:`, error.message);
    }
  }
};

// Exchange short-lived token for long-lived token
export const exchangeForLongLivedToken = async (shortLivedToken) => {
  try {
    console.log('=== EXCHANGING FOR LONG-LIVED TOKEN ===');
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/oauth/access_token?grant_type=fb_exchange_token&client_id=${FACEBOOK_APP_ID}&client_secret=${import.meta.env.VITE_META_APP_SECRET}&fb_exchange_token=${shortLivedToken}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log('Long-lived token response:', data);

    return data;
  } catch (error) {
    console.error('Error exchanging for long-lived token:', error);
    throw error;
  }
};

// Test access token permissions
export const testAccessTokenPermissions = async (userAccessToken) => {
  try {
    console.log('=== TESTING ACCESS TOKEN PERMISSIONS ===');
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/me/permissions?access_token=${userAccessToken}`
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error('Permissions API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }

    const data = await response.json();
    console.log('Access token permissions:', data);

    return data;
  } catch (error) {
    console.error('Error testing access token permissions:', error);
    throw error;
  }
};

// Get user profile data
export const getUserProfileData = async (userAccessToken) => {
  try {
    console.log('=== FETCHING USER PROFILE DATA ===');
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/me?fields=id,name,email,picture&access_token=${userAccessToken}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('User Profile API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('User profile data:', data);
    
    return data;
  } catch (error) {
    console.error('Error fetching user profile data:', error);
    throw error;
  }
};

// Test Instagram Business Account access
export const testInstagramBusinessAccountAccess = async (instagramBusinessAccountId, pageAccessToken) => {
  try {
    console.log('=== TESTING INSTAGRAM BUSINESS ACCOUNT ACCESS ===');
    console.log('Instagram Business Account ID:', instagramBusinessAccountId);
    
    // Try to get basic info first
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}?fields=id,username&access_token=${pageAccessToken}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Instagram Access Test Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('Instagram Business Account access test successful:', data);
    
    return data;
  } catch (error) {
    console.error('Error testing Instagram Business Account access:', error);
    throw error;
  }
};

// Get Instagram business account details with maximum information
export const getInstagramBusinessAccountDetails = async (instagramBusinessAccountId, pageAccessToken) => {
  try {
    console.log('=== FETCHING INSTAGRAM BUSINESS ACCOUNT DETAILS ===');
    console.log('Instagram Business Account ID:', instagramBusinessAccountId);
    
    // First test if we can access the account
    try {
      const accessTest = await testInstagramBusinessAccountAccess(instagramBusinessAccountId, pageAccessToken);
      console.log('✅ Access test successful, proceeding with detailed fetch...');
    } catch (accessError) {
      console.error('Cannot access Instagram Business Account:', accessError.message);
      throw accessError;
    }
    
    // Try with minimal fields first, then expand
    const basicFields = [
      'id',
      'username',
      'name',
      'profile_picture_url',
      'biography',
      'website'
    ].join(',');
    
    console.log('Trying with basic fields first...');
    const basicResponse = await fetch(
      `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}?fields=${basicFields}&access_token=${pageAccessToken}`
    );
    
    if (!basicResponse.ok) {
      const errorText = await basicResponse.text();
      console.error('Instagram Basic Fields Error Response:', errorText);
      throw new Error(`HTTP error! status: ${basicResponse.status} - ${errorText}`);
    }
    
    const basicData = await basicResponse.json();
    console.log('✅ Basic Instagram data successful:', basicData);
    
    // Now try to get additional fields
    try {
      const additionalFields = [
        'followers_count',
        'follows_count',
        'media_count'
      ].join(',');
      
      console.log('Trying to get additional fields...');
      const additionalResponse = await fetch(
        `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}?fields=${additionalFields}&access_token=${pageAccessToken}`
      );
      
      if (additionalResponse.ok) {
        const additionalData = await additionalResponse.json();
        console.log('✅ Additional Instagram data successful:', additionalData);
        
        // Merge the data
        const mergedData = { ...basicData, ...additionalData };
        console.log('✅ Merged Instagram Business Account details:', mergedData);
        return mergedData;
      } else {
        const errorText = await additionalResponse.text();
        console.warn('Additional fields failed:', errorText);
        
        // Try individual fields to see which ones work
        console.log('Trying individual fields...');
        const individualFields = ['followers_count', 'media_count'];
        const workingFields = {};
        
        for (const field of individualFields) {
          try {
            const individualResponse = await fetch(
              `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}?fields=${field}&access_token=${pageAccessToken}`
            );
            
            if (individualResponse.ok) {
              const individualData = await individualResponse.json();
              workingFields[field] = individualData[field];
              console.log(`✅ Field ${field} works:`, individualData[field]);
            } else {
              console.warn(`❌ Field ${field} failed`);
            }
          } catch (fieldError) {
            console.warn(`❌ Field ${field} error:`, fieldError.message);
          }
        }
        
        // Merge working fields with basic data
        const mergedData = { ...basicData, ...workingFields };
        console.log('✅ Merged with working fields:', mergedData);
        return mergedData;
      }
    } catch (additionalError) {
      console.warn('Additional fields failed, returning basic data only:', additionalError.message);
      return basicData;
    }
  } catch (error) {
    console.error('Error fetching Instagram business account details:', error);
    throw error;
  }
};

// Get Instagram media with maximum details
export const getInstagramMedia = async (instagramBusinessAccountId, pageAccessToken, limit = 10) => {
  try {
    console.log('=== FETCHING INSTAGRAM MEDIA ===');
    console.log('Instagram Business Account ID:', instagramBusinessAccountId);
    console.log('Limit:', limit);
    
    const fields = [
      'id',
      'caption',
      'media_type',
      'media_url',
      'thumbnail_url',
      'permalink',
      'timestamp',
      'like_count',
      'comments_count'
    ].join(',');
    
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}/media?fields=${fields}&limit=${limit}&access_token=${pageAccessToken}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Instagram Media API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('Instagram media data:', data);
    
    return data;
  } catch (error) {
    console.error('Error fetching Instagram media:', error);
    throw error;
  }
};

// Get Instagram media count (total posts)
export const getInstagramMediaCount = async (instagramBusinessAccountId, pageAccessToken) => {
  try {
    console.log('=== FETCHING INSTAGRAM MEDIA COUNT ===');
    console.log('Instagram Business Account ID:', instagramBusinessAccountId);
    
    // Try to get media count by fetching with limit=1 and checking the total count
    const response = await fetch(
      `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}/media?fields=id&limit=1&access_token=${pageAccessToken}`
    );
    
    if (!response.ok) {
      const errorText = await response.text();
      console.error('Instagram Media Count API Error Response:', errorText);
      throw new Error(`HTTP error! status: ${response.status} - ${errorText}`);
    }
    
    const data = await response.json();
    console.log('Instagram media count data:', data);
    
    // The response might include pagination info with total count
        return {
      media_count: data.data ? data.data.length : 0,
      total_count: data.paging?.cursors?.after ? 'More than 1' : data.data?.length || 0
    };
  } catch (error) {
    console.error('Error fetching Instagram media count:', error);
    throw error;
  }
};

// Try to get Instagram followers count using different approaches
export const getInstagramFollowersCount = async (instagramBusinessAccountId, pageAccessToken) => {
  try {
    console.log('=== FETCHING INSTAGRAM FOLLOWERS COUNT ===');
    console.log('Instagram Business Account ID:', instagramBusinessAccountId);
    
    // Try different field combinations
    const fieldAttempts = [
      'followers_count',
      'followers_count,media_count',
      'id,followers_count',
      'username,followers_count'
    ];
    
    for (const fields of fieldAttempts) {
      try {
        console.log(`Trying fields: ${fields}`);
        const response = await fetch(
          `https://graph.facebook.com/v23.0/${instagramBusinessAccountId}?fields=${fields}&access_token=${pageAccessToken}`
        );
        
        if (response.ok) {
          const data = await response.json();
          console.log(`✅ Success with fields ${fields}:`, data);
          
          if (data.followers_count !== undefined) {
            return { followers_count: data.followers_count };
          }
        } else {
          const errorText = await response.text();
          console.warn(`❌ Failed with fields ${fields}:`, errorText);
        }
      } catch (attemptError) {
        console.warn(`❌ Error with fields ${fields}:`, attemptError.message);
      }
    }
    
    console.warn('All followers count attempts failed');
    return { followers_count: null };
  } catch (error) {
    console.error('Error fetching Instagram followers count:', error);
    return { followers_count: null };
  }
};



// Validate Facebook Login for Business setup
export const validateFacebookLoginForBusinessSetup = () => {
  const issues = [];
  
  if (!FACEBOOK_APP_ID || FACEBOOK_APP_ID === '442224939723604') {
    issues.push('Facebook App ID not configured. Please set VITE_META_APP_ID in your .env file.');
  }
  
  if (!REDIRECT_URI) {
    issues.push('Redirect URI not configured.');
  }
  
  return {
    isValid: issues.length === 0,
    issues,
    config: {
      appId: FACEBOOK_APP_ID,
      redirectUri: REDIRECT_URI
    }
  };
};

// Helper function to format Instagram data for display
export const formatInstagramDataForDisplay = (instagramData) => {
  return {
    accountId: instagramData.id,
    username: instagramData.username,
    name: instagramData.name,
    profilePicture: instagramData.profile_picture_url,
    followers: instagramData.followers_count,
    mediaCount: instagramData.media_count,
    isConnected: true
  };
};

// Helper function to format page data for display
export const formatPageDataForDisplay = (pageData) => {
  return {
    pageId: pageData.id,
    pageName: pageData.name,
    pageAccessToken: pageData.access_token,
    hasInstagramAccount: !!pageData.instagram_business_account,
    instagramAccountId: pageData.instagram_business_account?.id || null
  };
};

export default {
  constructFacebookLoginForBusinessURL,
  isFacebookLoginForBusinessRedirect,
  parseFacebookLoginForBusinessRedirect,
  fetchUserPagesAndInstagramAccounts,
  completeFacebookLoginForBusinessFlow,
  logInstagramAccountsData,
  getInstagramBusinessAccountDetails,
  getInstagramMedia,
  validateFacebookLoginForBusinessSetup,
  formatInstagramDataForDisplay,
  formatPageDataForDisplay
};
