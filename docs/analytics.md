# Analytics System Documentation

## Overview
The analytics system uses a hybrid approach combining Drizzle ORM for basic operations and raw SQL (via Drizzle's `sql` tag) for complex analytics queries.

## Database Schema
Analytics data is stored in the `events` table with the following structure:
```typescript
export const events = pgTable("events", {
  id: uuid("id").primaryKey().defaultRandom(),
  type: text("type").notNull(),
  leadId: uuid("lead_id").references(() => leads.id),
  sessionId: uuid("session_id").notNull(),
  timestamp: timestamp("timestamp").defaultNow().notNull(),
  page: text("page"),
  data: jsonb("data").$type<EventData>().default({}),
});
```

## Query Patterns

### Simple Queries
For basic CRUD operations and simple queries, we use Drizzle's query builder:

```typescript
// Example: Get all events for a session
const events = await db.query.events.findMany({
  where: eq(events.sessionId, sessionId)
});
```

### Complex Analytics Queries
For complex analytics involving JSONB operations or advanced aggregations, we use raw SQL via Drizzle's `sql` tag:

```typescript
// Example: Get heatmap data with JSONB filtering
const results = await db.execute(sql`
  SELECT e.data->>'x' as x, e.data->>'y' as y, COUNT(*) as count
  FROM ${events}
  WHERE e.type = 'heatmap_interaction'
  AND e.data->>'type' = ${type}
  AND e.timestamp >= ${startDate}
  GROUP BY e.data->>'x', e.data->>'y'
`);
```

## Performance Metrics
Performance metrics are calculated using raw SQL queries to ensure optimal performance and flexibility with complex calculations.

### Available Metrics
- First Contentful Paint (FCP)
- Largest Contentful Paint (LCP)
- First Input Delay (FID)
- Cumulative Layout Shift (CLS)
- Time to First Byte (TTFB)

### Implementation Details
Each metric is calculated using specific SQL aggregations and JSONB operations. We use raw SQL queries for these calculations due to their complexity and the need for custom window functions and aggregations.

## Best Practices
1. Use Drizzle's query builder for simple CRUD operations
2. Use raw SQL (via `sql` tag) for:
   - Complex JSONB operations
   - Window functions
   - Complex aggregations
   - Performance-critical queries
3. Always type the results of raw SQL queries
4. Keep SQL queries in separate files for better organization

## Example Usage
```typescript
// Simple event tracking
await db.insert(events).values({
  type: "pageview",
  sessionId,
  page: "/dashboard",
  data: { referrer: document.referrer }
});

// Complex analytics query
const performanceMetrics = await db.execute(sql`
  SELECT 
    date_trunc('hour', timestamp) as hour,
    AVG((data->>'value')::float) as avg_value,
    PERCENTILE_CONT(0.75) WITHIN GROUP (ORDER BY (data->>'value')::float) as p75
  FROM ${events}
  WHERE type = 'performance'
  AND timestamp >= ${startDate}
  GROUP BY date_trunc('hour', timestamp)
  ORDER BY hour DESC
`);
``` 