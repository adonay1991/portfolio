# React Analytics Library

A lightweight, type-safe analytics library for React applications with built-in support for form tracking, blog engagement, and general event tracking.

## Features

- 🔄 Automatic page view tracking
- 📝 Multi-step form tracking
- 📚 Blog reading analytics
- 🔍 Session management
- 👤 Lead identification
- 🔄 Automatic retry mechanism
- 📊 Event queuing system
- 💾 Local storage persistence
- 🎯 TypeScript support

## Installation

```bash
# Using npm
npm install @yourdomain/analytics

# Using yarn
yarn add @yourdomain/analytics

# Using bun
bun add @yourdomain/analytics
```

## Quick Start

1. **Wrap your app with the provider:**

```tsx
import { AnalyticsProvider } from '@yourdomain/analytics';

function App({ children }) {
  return (
    <AnalyticsProvider
      config={{
        debug: process.env.NODE_ENV === 'development',
        trackForms: true,
        trackBlog: true,
      }}
    >
      {children}
    </AnalyticsProvider>
  );
}
```

2. **Track page views:**

```tsx
import { usePageTracking } from '@yourdomain/analytics';

function HomePage() {
  usePageTracking();
  return <div>Welcome!</div>;
}
```

3. **Track form progress:**

```tsx
import { useFormTracking } from '@yourdomain/analytics';

function ContactForm() {
  const { trackStep, trackCompletion } = useFormTracking({
    formId: 'contact',
    onStepChange: (step) => console.log(`Step changed to: ${step}`),
    onComplete: () => console.log('Form completed'),
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        trackCompletion({
          email: 'user@example.com',
          // ... other form data
        });
      }}
    >
      {/* Form steps */}
    </form>
  );
}
```

4. **Track blog engagement:**

```tsx
import { useBlogTracking } from '@yourdomain/analytics';

function BlogPost({ slug }) {
  useBlogTracking({
    postSlug: slug,
    contentSelector: 'article', // Optional
  });

  return <article>...</article>;
}
```

## Configuration Options

```typescript
interface AnalyticsConfig {
  debug?: boolean;              // Enable debug logging
  sessionDuration?: number;     // Session duration in minutes
  trackClicks?: boolean;        // Track click events
  trackForms?: boolean;         // Track form interactions
  trackBlog?: boolean;         // Track blog engagement
  onEvent?: (event: AnalyticsEvent) => void;  // Event callback
  onError?: (error: Error) => void;           // Error callback
}
```

## Event Types

The library tracks various types of events:

- `pageview` - Page views
- `click` - Click interactions
- `form_start` - Form initiation
- `form_step` - Form step changes
- `form_complete` - Form submissions
- `form_abandon` - Form abandonment
- `blog_read` - Blog reading starts
- `blog_scroll` - Scroll depth tracking
- `blog_engagement` - Reading engagement
- `blog_complete` - Reading completion
- `custom` - Custom events

## Lead Tracking

Track user information:

```typescript
import { useAnalytics } from '@yourdomain/analytics';

function ProfilePage() {
  const analytics = useAnalytics();

  const identifyUser = (userData) => {
    analytics.identify({
      email: userData.email,
      name: userData.name,
      company: userData.company,
      role: userData.role,
    });
  };

  return <div>...</div>;
}
```

## API Reference

### Hooks

- `useAnalytics()` - Access the analytics instance
- `usePageTracking()` - Track page views
- `useFormTracking(options)` - Track form interactions
- `useBlogTracking(options)` - Track blog engagement

### Analytics Class

- `track(type, data)` - Track custom events
- `identify(lead)` - Identify a lead
- `flush()` - Manually flush event queue

## Backend Integration

Events are automatically queued and sent to your backend endpoint:

```typescript
// Example endpoint structure
POST /api/analytics/events
Content-Type: application/json

{
  "events": [
    {
      "id": "uuid",
      "leadId": "uuid",
      "sessionId": "uuid",
      "type": "pageview",
      "page": "/home",
      "data": {},
      "timestamp": "2024-03-10T..."
    }
  ]
}
```

## TypeScript Support

The library is written in TypeScript and provides full type definitions:

```typescript
import type {
  AnalyticsConfig,
  AnalyticsEvent,
  EventType,
  Lead,
} from '@yourdomain/analytics';
```

## Best Practices

1. **Session Management**
   - Sessions automatically expire after inactivity
   - New sessions start on page reload after expiration

2. **Event Queuing**
   - Events are queued and sent in batches
   - Failed events are retried automatically
   - Queue is persisted across page reloads

3. **Performance**
   - Minimal bundle size
   - Efficient event batching
   - Debounced scroll tracking

## Contributing

We welcome contributions! Please see our contributing guidelines for details.

## License

MIT © [Your Name] 