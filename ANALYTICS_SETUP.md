# Analytics Dashboard Setup

## Current Implementation

The analytics dashboard in `/public/ad/dash.html` now includes:

### ✅ Real Data Integration
- **Smart Data Source**: Attempts to fetch from Vercel Analytics API first
- **Fallback Calculation**: Uses database activity (contact forms + testimonials) to estimate traffic
- **Formula**: 
  - Visitors = (contacts + testimonials) × 50
  - Page Views = visitors × 3
  - Trends calculated by comparing last 30 days vs previous 30 days

### ✅ Mobile Responsive Design
- **Adaptive Grid**: Metrics stack vertically on mobile (< 640px)
- **Touch-Friendly**: Minimum 44px button heights
- **Optimized Typography**: Smaller font sizes on mobile
- **Single Column Charts**: All charts stack on mobile for better readability

### 📊 Features
1. **Key Metrics Cards**
   - Total Visitors (with trend)
   - Page Views (with trend)
   - Avg. Session Duration
   - Bounce Rate

2. **Visualizations**
   - Traffic Over Time (30-day line chart)
   - Performance Score (circular gauge)
   - Top Pages (with change indicators)
   - Device Distribution (donut chart)
   - Core Web Vitals (LCP, FID, CLS)

## Setting Up Vercel Analytics (Optional)

To get real analytics data from Vercel:

### 1. Enable Vercel Analytics
```bash
# Already installed in package.json
npm install @vercel/analytics
```

### 2. Add Analytics to Your Site
The analytics script is already imported in your main site. Verify it's tracking:

```javascript
// In your main HTML files, add:
<script>
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
</script>
<script defer src="/_vercel/insights/script.js"></script>
```

### 3. Access Analytics API (Server-Side)

For production use with real Vercel Analytics API:

1. **Get your Vercel Access Token**:
   - Go to https://vercel.com/account/tokens
   - Create a new token with read access

2. **Create API endpoint** (e.g., `/api/analytics.js`):
```javascript
export default async function handler(req, res) {
  const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
  const VERCEL_PROJECT_ID = process.env.VERCEL_PROJECT_ID;
  
  const response = await fetch(
    `https://vercel.com/api/v1/analytics/${VERCEL_PROJECT_ID}/stats`,
    {
      headers: {
        Authorization: `Bearer ${VERCEL_TOKEN}`
      }
    }
  );
  
  const data = await response.json();
  res.json(data);
}
```

3. **Update `fetchVercelAnalytics()` in dash.html**:
```javascript
// Replace the fetch call with:
const response = await fetch('/api/analytics');
if (response.ok) {
  const data = await response.json();
  return parseVercelAnalyticsData(data);
}
```

## Current Data Sources

Without Vercel Analytics API access, the dashboard uses:

1. **Supabase Database Activity**:
   - Contact form submissions
   - Testimonial submissions
   - Date ranges for trend calculation

2. **Estimated Metrics**:
   - Conversion rate assumption: 2% (1 submission per 50 visitors)
   - Pages per session: 3
   - Default session duration: 142s
   - Default bounce rate: 38%

## Mobile Optimization

The dashboard is fully responsive with these breakpoints:

- **Desktop** (> 640px): Multi-column grid layout
- **Mobile** (≤ 640px): 
  - Single column stacked layout
  - Larger touch targets
  - Optimized font sizes
  - Collapsible filters

## Testing

To test the analytics dashboard:

1. Navigate to `/ad/dash.html`
2. Log in with admin credentials
3. Click the "Analytics" tab
4. View metrics calculated from your database activity

## Future Enhancements

- [ ] Integrate with Google Analytics
- [ ] Add real-time visitor tracking
- [ ] Export analytics reports
- [ ] Custom date range selection
- [ ] Geographic distribution map
- [ ] Referral source tracking
