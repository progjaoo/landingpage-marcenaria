/**
 * Google Analytics and Google Ads Integration Utility
 *
 * Instructions:
 * 1. Replace 'YOUR_GA_ID' and 'YOUR_ADS_ID' with real IDs provided by the client.
 * 2. This file provides a centralized way to trigger events from React components.
 */

export const GA_ID = 'G-XXXXXXXXXX'; // Replace with real Google Analytics ID
export const ADS_ID = 'AW-XXXXXXXXXX'; // Replace with real Google Ads ID

// Initialize GTAG
export const initAnalytics = () => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('config', GA_ID);
    window.gtag('config', ADS_ID);
  }
};

// Track Custom Events
export const trackEvent = (action, category, label, value) => {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  } else {
    console.log(`[Analytics Placeholder] Event tracked: ${action}`, { category, label, value });
  }
};

/**
 * SUGGESTED EVENTS:
 *
 * 1. WhatsApp Click:
 *    trackEvent('click', 'WhatsApp', 'Header CTA');
 *
 * 2. Form Submission:
 *    trackEvent('submit', 'Contact Form', 'Landing Page Footer');
 *
 * 3. Portfolio View:
 *    trackEvent('view', 'Portfolio', 'User scrolled to gallery');
 */

/*
  How to install scripts in index.html:

  <!-- Global site tag (gtag.js) - Google Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-XXXXXXXXXX');
    gtag('config', 'AW-XXXXXXXXXX');
  </script>
*/
