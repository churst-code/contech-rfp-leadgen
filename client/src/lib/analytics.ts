/**
 * Analytics tracking utility for ConTech HQ RFP website
 * Tracks user engagement events using Umami analytics
 */

declare global {
  interface Window {
    umami?: {
      track: (eventName: string, eventData?: Record<string, any>) => void;
    };
  }
}

export const trackEvent = (eventName: string, eventData?: Record<string, any>) => {
  try {
    // Track with Umami if available
    if (window.umami && typeof window.umami.track === 'function') {
      window.umami.track(eventName, eventData);
    }
    
    // Also log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.log('[Analytics]', eventName, eventData);
    }
  } catch (error) {
    console.error('Analytics tracking error:', error);
  }
};

// Predefined event tracking functions
export const analytics = {
  // PDF Download Events
  trackPDFDownload: (location: 'hero' | 'bottom') => {
    trackEvent('rfp_pdf_download', { location });
  },

  // Email Link Click Events
  trackEmailClick: (location: 'navigation' | 'hero' | 'submission' | 'footer' | 'quiz') => {
    trackEvent('email_link_click', { 
      location,
      email: 'partnerships@contechhq.com'
    });
  },

  // Quiz Events
  trackQuizStarted: () => {
    trackEvent('quiz_started');
  },

  trackQuizCompleted: (score: number, maxScore: number, status: string) => {
    trackEvent('quiz_completed', { 
      score, 
      maxScore,
      percentage: Math.round((score / maxScore) * 100),
      status 
    });
  },

  trackQuizAbandoned: (currentQuestion: number, totalQuestions: number) => {
    trackEvent('quiz_abandoned', { 
      currentQuestion, 
      totalQuestions,
      completionRate: Math.round((currentQuestion / totalQuestions) * 100)
    });
  },

  // Navigation Events
  trackSectionView: (section: string) => {
    trackEvent('section_viewed', { section });
  },

  // Page Events
  trackPageLoad: () => {
    trackEvent('rfp_page_load');
  },
};
