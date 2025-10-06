# Sentry Learning Guide: Hidden Gems and Advanced Patterns

## Overview
This guide covers the advanced Sentry patterns and "hidden gems" that aren't immediately obvious from basic documentation. These patterns will significantly improve your error monitoring and debugging capabilities.

## Key Concepts

### 1. Breadcrumbs vs Spans

**Breadcrumbs** are like a trail of breadcrumbs leading to an error:
- Track **what happened** before an error
- Record user actions, API calls, navigation
- Provide context for debugging
- Stored with every error automatically

**Spans** are performance measurements:
- Track **how long** operations take
- Measure database queries, API calls, user interactions
- Used for performance monitoring and optimization
- Create performance timelines

### 2. Scopes and Context

Scopes allow you to attach rich context to errors:

```typescript
Sentry.withScope((scope) => {
  scope.setTag('errorType', 'validation');
  scope.setContext('formState', { field: 'email', value: 'invalid' });
  scope.setUser({ id: 'user123', email: 'user@example.com' });
  Sentry.captureException(error);
});
```

### 3. Custom Fingerprinting

Control how Sentry groups similar errors:

```typescript
Sentry.withScope((scope) => {
  scope.setFingerprint(['user-not-found', userId]);
  Sentry.captureException(error);
});
```

## Advanced Patterns Demonstrated

### 1. Form Integration with React Hook Form

The `sentry-hook-form-integration.tsx` component demonstrates:

- **Field-level breadcrumbs**: Track every user interaction
- **Validation error context**: Include form state with errors
- **Performance tracking**: Measure form submission time
- **Data privacy**: Redact sensitive information
- **User journey tracking**: Complete sequence of actions

### 2. Nested Spans for Complex Operations

```typescript
await Sentry.startSpan({
  name: 'User Registration Flow',
  op: 'user.registration'
}, async (span) => {
  // Validation span
  await Sentry.startSpan({
    name: 'Validate User Data',
    op: 'validation'
  }, async () => {
    // validation logic
  });
  
  // Database span
  await Sentry.startSpan({
    name: 'Create User Record',
    op: 'db.create'
  }, async () => {
    // database logic
  });
});
```

### 3. Breadcrumb Categories and Levels

Use consistent categories for better filtering:

```typescript
// User actions
Sentry.addBreadcrumb({
  message: 'User clicked submit button',
  category: 'user-action',
  level: 'info'
});

// HTTP requests
Sentry.addBreadcrumb({
  message: 'API call completed',
  category: 'http',
  level: 'info',
  data: { status: 200, endpoint: '/api/users' }
});

// Form interactions
Sentry.addBreadcrumb({
  message: 'Field validation failed',
  category: 'form',
  level: 'warning',
  data: { field: 'email', error: 'Invalid format' }
});
```

## Production Best Practices

### 1. Environment-Specific Configuration

```typescript
Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  release: process.env.VERCEL_GIT_COMMIT_SHA,
  tracesSampleRate: process.env.NODE_ENV === 'production' ? 0.1 : 1.0,
  debug: process.env.NODE_ENV === 'development'
});
```

### 2. Data Privacy and Security

```typescript
const addFormBreadcrumb = (action: string, fieldName?: string, value?: unknown) => {
  Sentry.addBreadcrumb({
    message: `Form ${action}${fieldName ? ` on field: ${fieldName}` : ''}`,
    category: 'form',
    level: 'info',
    data: {
      action,
      fieldName,
      // Redact sensitive data
      value: fieldName && fieldName.toLowerCase().includes('password') ? '[REDACTED]' : value,
      timestamp: new Date().toISOString()
    }
  });
};
```

### 3. Error Boundaries with Sentry

```typescript
import { ErrorBoundary } from '@sentry/react';

function App() {
  return (
    <ErrorBoundary
      fallback={({ error, resetError }) => (
        <div>
          <h2>Something went wrong!</h2>
          <button onClick={resetError}>Try again</button>
        </div>
      )}
      beforeCapture={(scope, error, errorInfo) => {
        scope.setTag('errorBoundary', 'react');
        scope.setContext('errorInfo', errorInfo);
      }}
    >
      <YourApp />
    </ErrorBoundary>
  );
}
```

## Testing Your Implementation

### 1. Check Breadcrumbs in Console

Enable Sentry debug mode to see breadcrumbs in console:

```typescript
Sentry.init({
  debug: true, // Only in development
  // ... other config
});
```

### 2. Verify in Sentry Dashboard

1. Go to your Sentry project dashboard
2. Navigate to Issues
3. Click on an error to see:
   - Breadcrumbs timeline
   - Performance spans
   - User context
   - Custom tags and data

### 3. Test Different Scenarios

The demo pages include buttons to test:
- Form field interactions
- Validation errors
- API call failures
- Performance tracking

## Common Pitfalls to Avoid

### 1. Over-breadcrumbing
Don't add breadcrumbs for every single state change. Focus on meaningful user actions.

### 2. Sensitive Data Exposure
Always redact passwords, tokens, and other sensitive information.

### 3. Performance Impact
Use appropriate sampling rates in production to avoid performance issues.

### 4. Inconsistent Categorization
Use consistent category names across your application for better filtering.

## Next Steps

1. **Explore the demo pages**: `/sentry-example-page` and `/sentry-form-demo`
2. **Test different scenarios**: Try the various buttons and form interactions
3. **Check your Sentry dashboard**: See how the data appears in production
4. **Integrate with your forms**: Apply these patterns to your actual forms
5. **Set up alerts**: Configure Sentry to notify you of critical errors

## Resources

- [Sentry React Documentation](https://docs.sentry.io/platforms/javascript/guides/react/)
- [Sentry Next.js Documentation](https://docs.sentry.io/platforms/javascript/guides/nextjs/)
- [Sentry Performance Monitoring](https://docs.sentry.io/product/performance/)
- [Sentry Error Boundaries](https://docs.sentry.io/platforms/javascript/guides/react/features/errorboundary/)
