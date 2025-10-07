import mixpanel from 'mixpanel-browser';

const MIXPANEL_TOKEN = process.env.NEXT_PUBLIC_MIXPANEL_TOKEN;

// Track initialization state
let isInitialized = false;

export const initMixpanel = () => {
    if (!MIXPANEL_TOKEN) {
        console.error('❌ Mixpanel token is missing! Check your .env file.');
        console.error('Add NEXT_PUBLIC_MIXPANEL_TOKEN=your_token_here to your .env file');
        return false;
    }

    try {
        mixpanel.init(MIXPANEL_TOKEN, {
            autocapture: {
                pageview: "full-url",
                click: true,
                input: true,
                rage_click: true,
                scroll: true,
                submit: true,
                capture_text_content: true,
            },
            debug: process.env.NODE_ENV === 'development', // Enable debug in development
        });

        isInitialized = true;
        console.log('✅ Mixpanel initialized successfully');

        // Test event to verify setup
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
        mixpanel.track(eventName, {
            ...properties,
            timestamp: new Date().toISOString(),
        });
        console.log('📊 Event tracked:', eventName, properties);
    } catch (error) {
        console.error('❌ Failed to track event:', eventName, error);
    }
}

// Track page views
export const trackPageView = (url: string) => {
    if (!isInitialized) {
        console.warn('⚠️ Mixpanel not initialized. Page view not tracked:', url);
        return;
    }

    try {
        mixpanel.track('Page View', {
            url: url,
            timestamp: new Date().toISOString(),
            referrer: document.referrer,
            title: document.title
        });
        console.log('📄 Page view tracked:', url);
    } catch (error) {
        console.error('❌ Failed to track page view:', url, error);
    }
}

// Check if Mixpanel is ready
export const isMixpanelReady = () => isInitialized;