'use client';

import { trackEvent, trackPageView, isMixpanelReady } from '@/lib/mixpanelCLient';
import { Button } from '@heroui/button';
import { Card, CardBody, CardHeader } from '@heroui/card';
import { useState } from 'react';

export default function MixpanelTest() {
    const [events, setEvents] = useState<string[]>([]);

    const addEvent = (eventName: string) => {
        setEvents(prev => [...prev, `${new Date().toLocaleTimeString()}: ${eventName}`]);
    };

    const testBasicEvent = () => {
        trackEvent('Test Button Clicked', {
            buttonType: 'basic',
            timestamp: new Date().toISOString()
        });
        addEvent('Basic Event Sent');
    };

    const testFormEvent = () => {
        trackEvent('Test Form Interaction', {
            formType: 'test',
            field: 'testField',
            value: 'testValue',
            timestamp: new Date().toISOString()
        });
        addEvent('Form Event Sent');
    };

    const testUserJourney = () => {
        trackEvent('User Journey Step', {
            step: 'test_component_interaction',
            journey: 'mixpanel_testing',
            timestamp: new Date().toISOString()
        });
        addEvent('User Journey Event Sent');
    };

    const testPageView = () => {
        trackPageView('/test-page-view');
        addEvent('Page View Event Sent');
    };

    const clearEvents = () => {
        setEvents([]);
    };

    return (
        <div className="max-w-2xl mx-auto p-6">
            <Card>
                <CardHeader>
                    <h2 className="text-2xl font-bold">Mixpanel Event Testing</h2>
                    <p className="text-sm text-gray-600">
                        Status: {isMixpanelReady() ? '✅ Ready' : '❌ Not Ready'}
                    </p>
                </CardHeader>
                <CardBody className="space-y-4">
                    <div className="flex gap-2 flex-wrap">
                        <Button
                            color="primary"
                            onClick={testBasicEvent}
                            disabled={!isMixpanelReady()}
                        >
                            Test Basic Event
                        </Button>
                        <Button
                            color="secondary"
                            onClick={testFormEvent}
                            disabled={!isMixpanelReady()}
                        >
                            Test Form Event
                        </Button>
                        <Button
                            color="success"
                            onClick={testUserJourney}
                            disabled={!isMixpanelReady()}
                        >
                            Test User Journey
                        </Button>
                        <Button
                            color="warning"
                            onClick={testPageView}
                            disabled={!isMixpanelReady()}
                        >
                            Test Page View
                        </Button>
                        <Button
                            color="danger"
                            onClick={clearEvents}
                        >
                            Clear Events
                        </Button>
                    </div>

                    <div className="mt-4">
                        <h3 className="font-semibold mb-2">Event Log:</h3>
                        <div className="bg-gray-100 p-3 rounded max-h-40 overflow-y-auto">
                            {events.length === 0 ? (
                                <p className="text-gray-500">No events sent yet</p>
                            ) : (
                                events.map((event, index) => (
                                    <div key={index} className="text-sm font-mono">
                                        {event}
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="mt-4 p-3 bg-blue-50 rounded">
                        <h4 className="font-semibold text-blue-800">Debugging Tips:</h4>
                        <ul className="text-sm text-blue-700 mt-1 space-y-1">
                            <li>• Check browser console for Mixpanel logs</li>
                            <li>• Open Network tab to see Mixpanel API calls</li>
                            <li>• Verify token in .env file</li>
                            <li>• Check Mixpanel dashboard for events</li>
                        </ul>
                    </div>
                </CardBody>
            </Card>
        </div>
    );
}
