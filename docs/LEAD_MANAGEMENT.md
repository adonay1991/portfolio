# Lead Management System

## Overview
A complete lead management system with automated follow-ups, status tracking, and conversion optimization.

## Architecture

### Database Schema
- **leads**: Core lead information with status tracking
- **contactSubmissions**: Detailed form submissions with metadata
- **leadActivities**: Activity timeline for each lead
- **emailTemplates**: Configurable email templates for automation

### Lead Status Pipeline
1. **new** - Fresh submission, not yet contacted
2. **contacted** - Initial contact made
3. **qualified** - Lead qualified as potential client
4. **proposal** - Proposal sent
5. **negotiation** - In negotiation phase
6. **won** - Deal closed successfully
7. **lost** - Deal lost or lead went cold
8. **re-engaged** - Previous lead returned

## Contact Form Strategy

### Phase 1: Simple Capture (Implemented)
- Minimal friction form with only essential fields
- Name, Email, Company (optional), Message
- Instant confirmation email
- Admin notification with lead details

### Phase 2: Email Qualification (Automated)
- **Day 0**: Confirmation email with expectations
- **Day 2**: First follow-up offering call times
- **Day 7**: Check-in with soft close
- **Day 30**: Final follow-up before marking as lost

### Phase 3: Manual Qualification
- Review message content and company info
- Score leads based on:
  - Company size/type
  - Project urgency
  - Budget indicators
  - Technical fit

## Admin Dashboard

Access at `/admin/leads`

### Features
- Real-time lead overview with stats
- Status management with drag-and-drop
- Activity timeline for each lead
- Quick actions (email, notes, follow-up)
- CSV export for reporting

### Key Metrics
- Total leads
- New leads (requiring action)
- Qualified leads
- Won deals
- Conversion rate

## Automation Setup

### Follow-up Cron Job
Set up daily cron at 9 AM to:
1. Send automated follow-ups based on timeline
2. Alert admin about stale qualified leads
3. Auto-close cold leads after 30 days

### Vercel Cron Configuration
```json
{
  "crons": [{
    "path": "/api/cron/follow-up",
    "schedule": "0 9 * * *"
  }]
}
```

### Environment Variables Required
```env
# Email Service
RESEND_API_KEY=re_xxxxx
NOTIFICATION_EMAIL=your-email@example.com

# Cron Security
CRON_SECRET=your-secret-key

# Database
DATABASE_URL=postgresql://...

# Base URL
NEXT_PUBLIC_BASE_URL=https://petruarakiss.com
```

## Email Templates

### Confirmation Email (Immediate)
- Thanks for reaching out
- Sets expectations (24-48 hour response)
- No sales pressure

### Follow-up Day 2
- Acknowledges their inquiry
- Offers specific meeting times
- Shows availability and interest

### Follow-up Day 7
- Soft check-in
- Acknowledges they might be busy
- Offers to close conversation

### Follow-up Day 30
- Final touchpoint
- Wishes them success
- Keeps door open for future

## Lead Scoring (Future Enhancement)

### Scoring Factors
- **Company Size**: Enterprise (+3), Mid-market (+2), Startup (+1)
- **Message Quality**: Technical detail (+2), Clear requirements (+2)
- **Urgency Indicators**: Timeline mentioned (+2), "ASAP" (+3)
- **Budget Indicators**: Previous budget mentioned (+3)
- **Source**: Direct (+1), Referral (+3), Content (+2)

### Automatic Actions by Score
- **Score > 8**: Immediate notification, prioritize response
- **Score 5-8**: Standard 24-hour response
- **Score < 5**: Automated follow-up sequence

## Best Practices

### Response Times
- New leads: Within 24 hours
- Qualified leads: Within 4 hours
- Proposals: Follow up within 48 hours

### Lead Nurturing
- Add value in every interaction
- Share relevant blog posts or resources
- Don't over-automate qualified leads
- Personal touch for high-value prospects

### Data Hygiene
- Weekly review of stale leads
- Monthly export and analysis
- Quarterly pipeline review
- Annual template optimization

## Conversion Optimization

### Current Funnel
1. **Visit**: User lands on site
2. **Engage**: Reads content, explores services
3. **Submit**: Fills contact form (2-3% target)
4. **Qualify**: Lead is qualified (30-40% target)
5. **Propose**: Proposal sent (50% target)
6. **Close**: Deal won (25-30% target)

### Target Metrics
- Form conversion: 2-3% of visitors
- Lead qualification: 30-40% of submissions
- Proposal acceptance: 25-30% of proposals
- Overall conversion: 0.15-0.3% of visitors to clients

## Security Considerations

1. **API Protection**: Cron endpoints require secret key
2. **Data Privacy**: PII stored securely, GDPR compliant
3. **Email Verification**: Consider adding email verification
4. **Rate Limiting**: Implement form submission limits
5. **Backup**: Regular database backups

## Future Enhancements

1. **Lead Scoring Algorithm**: ML-based scoring
2. **Calendar Integration**: Direct meeting scheduling
3. **Email Tracking**: Open and click tracking
4. **A/B Testing**: Form and email variations
5. **Chatbot Pre-qualification**: AI assistant for initial Q&A
6. **Pipeline Analytics**: Detailed conversion funnel analysis
7. **Multi-channel**: SMS and WhatsApp integration
8. **Partner Portal**: Referral tracking system