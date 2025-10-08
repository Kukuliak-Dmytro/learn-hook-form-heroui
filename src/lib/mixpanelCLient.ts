import mixpanel from 'mixpanel-browser';

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

// Track initialization state
let isInitialized = false;

// Session tracking
let sessionStartTime: number | null = null;
let sessionId: string | null = null;

export const initMixpanel = () => {
    if (!MIXPANEL_TOKEN) {
        console.warn('⚠️ Mixpanel token is missing! Analytics disabled.');
        console.warn('Add NEXT_PUBLIC_MIXPANEL_TOKEN=your_token_here to your .env.local file');
        return false;
    }

    try {
        mixpanel.init(MIXPANEL_TOKEN, {
            autocapture: false, // Disable autocapture for better control
            debug: false, // Disable debug logging
            // this shit's required
            api_host: 'https://api-eu.mixpanel.com',
        });

        isInitialized = true;
        // console.log('✅ Mixpanel initialized successfully'); // Disabled verbose logging

        // Initialize session tracking
        startSession();

        // Test event to verify setup (silent)
        mixpanel.track('Mixpanel Initialized', {
            timestamp: new Date().toISOString(),
            environment: process.env.NODE_ENV
        });

        return true;
    } catch (error) {
        console.error('❌ Failed to initialize Mixpanel:', error);
        return false;
    }
}

// Enhanced tracking function with error handling
export const trackEvent = (eventName: string, properties?: Record<string, unknown>) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. Event not tracked:', eventName);
        return;
    }

    try {
        const eventData = {
            ...properties,
            timestamp: new Date().toISOString(),
        };

        mixpanel.track(eventName, eventData);
        // console.log('📊 Event tracked:', eventName, eventData); // Disabled verbose logging

        // Additional debug info (disabled)
        // console.log('🔍 Mixpanel debug info:', {
        //     token: MIXPANEL_TOKEN,
        //     isInitialized,
        //     eventName,
        //     properties: eventData
        // });
    } catch (error) {
        console.error('❌ Failed to track event:', eventName, error);
    }
}

// Track page views with optional additional properties
export const trackPageView = (url: string, additionalProperties?: Record<string, unknown>) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. Page view not tracked:', url);
        return;
    }

    try {
        const urlObj = new URL(url, window.location.origin);
        const searchParams = Object.fromEntries(urlObj.searchParams);

        mixpanel.track('Page View', {
            url: url,
            pathname: urlObj.pathname,
            search_params: searchParams,
            timestamp: new Date().toISOString(),
            referrer: document.referrer,
            title: document.title,
            user_authenticated: !!sessionId, // Simple check if user is in session
            session_id: sessionId,
            ...additionalProperties // Merge any additional properties
        });
        // console.log('📄 Page view tracked:', url, additionalProperties); // Disabled verbose logging
    } catch (error) {
        console.error('❌ Failed to track page view:', url, error);
    }
}

// Set user identification with Supabase ID as distinct ID
export const identifyUser = (supabaseUserId: string, userProperties?: Record<string, unknown>) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. User identification not set:', supabaseUserId);
        return;
    }

    try {
        // Set the Supabase user ID as the distinct ID
        mixpanel.identify(supabaseUserId);

        // Set user properties
        if (userProperties) {
            mixpanel.people.set({
                ...userProperties,
                supabase_user_id: supabaseUserId,
                $email: userProperties.email, // Set email as a special property
                $name: userProperties.first_name ? `${userProperties.first_name} ${userProperties.last_name || ''}`.trim() : undefined
            });
        }

        // console.log('👤 User identified with Supabase ID:', supabaseUserId, userProperties); // Disabled verbose logging
    } catch (error) {
        console.error('❌ Failed to identify user:', supabaseUserId, error);
    }
}

// Clear user identification (for logout)
export const clearUser = () => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. User not cleared');
        return;
    }

    try {
        mixpanel.reset();
        // console.log('👤 User cleared'); // Disabled verbose logging
    } catch (error) {
        console.error('❌ Failed to clear user:', error);
    }
}

// Force set distinct ID for new users
export const setDistinctId = (supabaseUserId: string) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. Distinct ID not set:', supabaseUserId);
        return;
    }

    try {
        // This forces Mixpanel to use the Supabase ID as distinct ID
        mixpanel.identify(supabaseUserId);
        // console.log('🆔 Distinct ID set to Supabase ID:', supabaseUserId); // Disabled verbose logging
    } catch (error) {
        console.error('❌ Failed to set distinct ID:', supabaseUserId, error);
    }
}

// Set user properties
export const setUserProperties = (properties: Record<string, unknown>) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. User properties not set');
        return;
    }

    try {
        mixpanel.people.set(properties);
        // console.log('👤 User properties set:', properties); // Disabled verbose logging
    } catch (error) {
        console.error('❌ Failed to set user properties:', properties, error);
    }
}

// Session management functions
export const startSession = () => {
    sessionStartTime = Date.now();
    sessionId = crypto.randomUUID();
    // console.log('🔄 Session started:', sessionId); // Disabled verbose logging
}

export const endSession = () => {
    if (sessionStartTime) {
        const sessionDuration = Math.floor((Date.now() - sessionStartTime) / 1000);
        // console.log('🔄 Session ended. Duration:', sessionDuration, 'seconds'); // Disabled verbose logging

        // Track session end event
        trackEvent('Session Ended', {
            session_id: sessionId,
            session_duration: sessionDuration,
            timestamp: new Date().toISOString()
        });

        sessionStartTime = null;
        sessionId = null;
    }
}

export const getSessionDuration = () => {
    if (sessionStartTime) {
        return Math.floor((Date.now() - sessionStartTime) / 1000);
    }
    return 0;
}

export const getSessionId = () => sessionId;

// Enhanced tracking function with session data
export const trackEventWithSession = (eventName: string, properties?: Record<string, unknown>) => {
    const sessionProperties = {
        session_id: sessionId,
        session_duration: getSessionDuration(),
        ...properties
    };

    trackEvent(eventName, sessionProperties);
}

// Check if Mixpanel is ready
export const isMixpanelReady = () => isInitialized;