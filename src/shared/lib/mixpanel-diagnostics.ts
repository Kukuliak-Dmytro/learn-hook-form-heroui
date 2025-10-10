// Mixpanel Diagnostics Utility
// Run this in browser console to diagnose issues

export const runMixpanelDiagnostics = () => {
    console.log('🔍 Running Mixpanel Diagnostics...');

    // Check environment variables
    console.log('1. Environment Variables:');
    console.log('   NEXT_PUBLIC_MIXPANEL_TOKEN:', process.env.NEXT_PUBLIC_MIXPANEL_TOKEN);
    console.log('   NODE_ENV:', process.env.NODE_ENV);

    // Check if Mixpanel is loaded
    console.log('2. Mixpanel SDK:');
    console.log('   Mixpanel loaded:', typeof window !== 'undefined' && 'mixpanel' in window);

    // Check network connectivity
    console.log('3. Network Test:');
    fetch('https://api.mixpanel.com/track', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            event: 'Diagnostic Test',
            properties: {
                token: process.env.NEXT_PUBLIC_MIXPANEL_TOKEN,
                distinct_id: 'diagnostic-test',
                time: Date.now()
            }
        })
    })
        .then(response => {
            console.log('   API Response Status:', response.status);
            console.log('   API Response OK:', response.ok);
            return response.text();
        })
        .then(text => {
            console.log('   API Response Body:', text);
        })
        .catch(error => {
            console.error('   API Error:', error);
        });

    // Check for ad blockers
    console.log('4. Ad Blocker Check:');
    const testScript = document.createElement('script');
    testScript.src = 'https://cdn.mxpnl.com/libs/mixpanel-2-latest.min.js';
    testScript.onload = () => console.log('   ✅ Mixpanel CDN accessible');
    testScript.onerror = () => console.log('   ❌ Mixpanel CDN blocked (possible ad blocker)');
    document.head.appendChild(testScript);

    // Check localStorage
    console.log('5. Local Storage:');
    console.log('   Mixpanel data:', Object.keys(localStorage).filter(key => key.includes('mixpanel')));

    console.log('🔍 Diagnostics complete. Check the output above for issues.');
};

// Make it available globally for console testing
if (typeof window !== 'undefined') {
    (window as unknown as Record<string, unknown>).runMixpanelDiagnostics = runMixpanelDiagnostics;
}
