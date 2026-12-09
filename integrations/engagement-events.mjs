// Fixed product labels only. Never accept form values or customer identifiers.
export const DEMO_CONTENT = ['linkd', 'jewellink', 'countretail', 'jewelhire',
  'make-a-sale', 'repair-management', 'custom-management', 'invoice-ai',
  'inventory-management', 'inventory-security', 'customer-story', 'owner-story'];
export const ENGAGEMENT_EVENTS = ['ViewContent', 'LinkdDemoEngaged', 'LinkdDemoComplete', 'LinkdVideoStart', 'LinkdVideo15Seconds', 'LinkdFormStart', 'LinkdEngagedVisit'];
export function engagementData(name, content) {
  if (!ENGAGEMENT_EVENTS.includes(name)) return null;
  if (name === 'ViewContent' || name === 'LinkdDemoEngaged' || name === 'LinkdDemoComplete') {
    return DEMO_CONTENT.includes(content) ? { content_name: content, content_category: 'guided_demo' } : null;
  }
  return content === undefined ? {} : null;
}
