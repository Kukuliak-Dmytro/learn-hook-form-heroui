"use client";

import Head from "next/head";
import * as Sentry from "@sentry/nextjs";
import { useState, useEffect } from "react";

// Custom error class for demonstration purposes
// In production, you'd typically use more specific error types
class SentryExampleFrontendError extends Error {
  constructor(message: string | undefined) {
    super(message);
    this.name = "SentryExampleFrontendError";
  }
}

// Helper function to demonstrate breadcrumb patterns for forms
// This shows how you'd integrate Sentry with React Hook Form
const addFormBreadcrumb = (action: string, fieldName?: string, value?: unknown) => {
  Sentry.addBreadcrumb({
    message: `Form ${action}${fieldName ? ` on field: ${fieldName}` : ''}`,
    category: 'form',
    level: 'info',
    data: {
      action,
      fieldName,
      // Only include value if it's not sensitive (no passwords, etc.)
      value: fieldName && fieldName.toLowerCase().includes('password') ? '[REDACTED]' : value,
      timestamp: new Date().toISOString()
    }
  });
};

export default function Page() {
  const [hasSentError, setHasSentError] = useState(false);
  const [isConnected, setIsConnected] = useState(true);

  // Initialize breadcrumbs to track user journey
  useEffect(() => {
    // Add breadcrumb when component mounts - this helps track user navigation
    Sentry.addBreadcrumb({
      message: 'User visited Sentry example page',
      category: 'navigation',
      level: 'info',
      data: {
        page: 'sentry-example',
        timestamp: new Date().toISOString()
      }
    });

    async function checkConnectivity() {
      // Add breadcrumb for connectivity check - useful for debugging network issues
      Sentry.addBreadcrumb({
        message: 'Checking Sentry connectivity',
        category: 'system',
        level: 'info'
      });

      const result = await Sentry.diagnoseSdkConnectivity();
      const connected = result !== 'sentry-unreachable';
      setIsConnected(connected);

      // Add breadcrumb with connectivity result
      Sentry.addBreadcrumb({
        message: `Sentry connectivity check completed: ${connected ? 'connected' : 'disconnected'}`,
        category: 'system',
        level: connected ? 'info' : 'warning',
        data: { connectivityResult: result }
      });
    }
    checkConnectivity();
  }, []);

  return (
    <div>
      <Head>
        <title>sentry-example-page</title>
        <meta name="description" content="Test Sentry for your Next.js app!" />
      </Head>

      <main>
        <div className="flex-spacer" />
        <svg height="40" width="40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M21.85 2.995a3.698 3.698 0 0 1 1.353 1.354l16.303 28.278a3.703 3.703 0 0 1-1.354 5.053 3.694 3.694 0 0 1-1.848.496h-3.828a31.149 31.149 0 0 0 0-3.09h3.815a.61.61 0 0 0 .537-.917L20.523 5.893a.61.61 0 0 0-1.057 0l-3.739 6.494a28.948 28.948 0 0 1 9.63 10.453 28.988 28.988 0 0 1 3.499 13.78v1.542h-9.852v-1.544a19.106 19.106 0 0 0-2.182-8.85 19.08 19.08 0 0 0-6.032-6.829l-1.85 3.208a15.377 15.377 0 0 1 6.382 12.484v1.542H3.696A3.694 3.694 0 0 1 0 34.473c0-.648.17-1.286.494-1.849l2.33-4.074a8.562 8.562 0 0 1 2.689 1.536L3.158 34.17a.611.611 0 0 0 .538.917h8.448a12.481 12.481 0 0 0-6.037-9.09l-1.344-.772 4.908-8.545 1.344.77a22.16 22.16 0 0 1 7.705 7.444 22.193 22.193 0 0 1 3.316 10.193h3.699a25.892 25.892 0 0 0-3.811-12.033 25.856 25.856 0 0 0-9.046-8.796l-1.344-.772 5.269-9.136a3.698 3.698 0 0 1 3.2-1.849c.648 0 1.285.17 1.847.495Z" fill="currentcolor" />
        </svg>
        <h1>
          sentry-example-page
        </h1>

        <p className="description">
          Click the button below, and view the sample error on the Sentry <a target="_blank" href="https://dmytro-uz.sentry.io/issues/?project=4510141603709008">Issues Page</a>.
          For more details about setting up Sentry, <a target="_blank"
            href="https://docs.sentry.io/platforms/javascript/guides/nextjs/">read our docs</a>.
        </p>

        <button
          type="button"
          onClick={async () => {
            // Add breadcrumb when user initiates the error flow
            Sentry.addBreadcrumb({
              message: 'User clicked "Throw Sample Error" button',
              category: 'user-action',
              level: 'info',
              data: {
                buttonId: 'throw-error-btn',
                timestamp: new Date().toISOString(),
                userAgent: navigator.userAgent
              }
            });

            // Use Sentry's withScope to add context that will be attached to the error
            Sentry.withScope((scope) => {
              // Set tags for better error grouping and filtering
              scope.setTag('errorType', 'demo');
              scope.setTag('component', 'sentry-example-page');

              // Set context about the user's environment
              scope.setContext('userEnvironment', {
                connected: isConnected,
                hasSentError: hasSentError,
                pageUrl: window.location.href
              });

              // Set user information (in a real app, this would come from auth)
              scope.setUser({
                id: 'demo-user',
                username: 'sentry-learner'
              });

              // Start a span to measure the entire error flow performance
              Sentry.startSpan({
                name: 'Complete Error Demo Flow',
                op: 'demo.error-flow'
              }, async () => {
                // Add breadcrumb for API call initiation
                Sentry.addBreadcrumb({
                  message: 'Initiating backend API call',
                  category: 'http',
                  level: 'info',
                  data: { endpoint: '/api/sentry-example-api' }
                });

                // Nested span for the API call specifically
                await Sentry.startSpan({
                  name: 'Backend API Call',
                  op: 'http.client'
                }, async () => {
                  const res = await fetch("/api/sentry-example-api");

                  // Add breadcrumb with API response details
                  Sentry.addBreadcrumb({
                    message: `API call completed with status: ${res.status}`,
                    category: 'http',
                    level: res.ok ? 'info' : 'warning',
                    data: {
                      status: res.status,
                      statusText: res.statusText,
                      url: res.url
                    }
                  });

                  if (!res.ok) {
                    setHasSentError(true);
                  }
                });

                // Add breadcrumb before throwing the frontend error
                Sentry.addBreadcrumb({
                  message: 'About to throw frontend error',
                  category: 'error',
                  level: 'error',
                  data: { errorType: 'SentryExampleFrontendError' }
                });

                // Throw the error - this will be captured with all the context above
                throw new SentryExampleFrontendError("This error is raised on the frontend of the example page.");
              });
            });
          }}
          disabled={!isConnected}
        >
          <span>
            Throw Sample Error
          </span>
        </button>

        {hasSentError ? (
          <p className="success">
            Error sent to Sentry.
          </p>
        ) : !isConnected ? (
          <div className="connectivity-error">
            <p>It looks like network requests to Sentry are being blocked, which will prevent errors from being captured. Try disabling your ad-blocker to complete the test.</p>
          </div>
        ) : (
          <div className="success_placeholder" />
        )}

        {/* Demonstration section showing breadcrumb patterns for forms */}
        <div className="mt-10 p-5 border border-gray-300 rounded-lg max-w-2xl">
          <h3 className="mt-0 text-gray-800 text-lg font-semibold">Form Breadcrumb Demonstration</h3>
          <p className="text-gray-600 text-sm mb-4">
            This shows how breadcrumbs work with form interactions.
            Open your browser&apos;s developer console to see breadcrumbs being added.
          </p>

          <div className="flex gap-2 flex-wrap">
            <button
              type="button"
              onClick={() => addFormBreadcrumb('field focused', 'email')}
              className="px-4 py-2 border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors"
            >
              Simulate Field Focus
            </button>

            <button
              type="button"
              onClick={() => addFormBreadcrumb('field changed', 'email', 'user@example.com')}
              className="px-4 py-2 border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors"
            >
              Simulate Field Change
            </button>

            <button
              type="button"
              onClick={() => addFormBreadcrumb('validation failed', 'password', 'weak password')}
              className="px-4 py-2 border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors"
            >
              Simulate Validation Error
            </button>

            <button
              type="button"
              onClick={() => addFormBreadcrumb('form submitted')}
              className="px-4 py-2 border border-gray-300 rounded bg-white hover:bg-gray-50 transition-colors"
            >
              Simulate Form Submit
            </button>
          </div>

          <div className="mt-4 p-3 bg-gray-100 rounded text-xs">
            <strong>What you&apos;ll see in Sentry:</strong>
            <ul className="mt-2 ml-5 space-y-1">
              <li>Breadcrumbs showing the sequence of user actions</li>
              <li>Form field interactions with timestamps</li>
              <li>Validation errors with context</li>
              <li>All attached to any errors that occur</li>
            </ul>
          </div>
        </div>

        <div className="flex-spacer" />

      </main>

      <style>{`
        main {
          display: flex;
          min-height: 100vh;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          gap: 16px;
          padding: 16px;
          font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
        }

        h1 {
          padding: 0px 4px;
          border-radius: 4px;
          background-color: rgba(24, 20, 35, 0.03);
          font-family: monospace;
          font-size: 20px;
          line-height: 1.2;
        }

        p {
          margin: 0;
          font-size: 20px;
        }

        a {
          color: #6341F0;
          text-decoration: underline;
          cursor: pointer;

          @media (prefers-color-scheme: dark) {
            color: #B3A1FF;
          }
        }

        button {
          border-radius: 8px;
          color: white;
          cursor: pointer;
          background-color: #553DB8;
          border: none;
          padding: 0;
          margin-top: 4px;

          & > span {
            display: inline-block;
            padding: 12px 16px;
            border-radius: inherit;
            font-size: 20px;
            font-weight: bold;
            line-height: 1;
            background-color: #7553FF;
            border: 1px solid #553DB8;
            transform: translateY(-4px);
          }

          &:hover > span {
            transform: translateY(-8px);
          }

          &:active > span {
            transform: translateY(0);
          }

          &:disabled {
	            cursor: not-allowed;
	            opacity: 0.6;
	
	            & > span {
	              transform: translateY(0);
	              border: none
	            }
	          }
        }

        .description {
          text-align: center;
          color: #6E6C75;
          max-width: 500px;
          line-height: 1.5;
          font-size: 20px;

          @media (prefers-color-scheme: dark) {
            color: #A49FB5;
          }
        }

        .flex-spacer {
          flex: 1;
        }

        .success {
          padding: 12px 16px;
          border-radius: 8px;
          font-size: 20px;
          line-height: 1;
          background-color: #00F261;
          border: 1px solid #00BF4D;
          color: #181423;
        }

        .success_placeholder {
          height: 46px;
        }

        .connectivity-error {
          padding: 12px 16px;
          background-color: #E50045;
          border-radius: 8px;
          width: 500px;
          color: #FFFFFF;
          border: 1px solid #A80033;
          text-align: center;
          margin: 0;
        }
        
        .connectivity-error a {
          color: #FFFFFF;
          text-decoration: underline;
        }
      `}</style>
    </div>
  );
}
