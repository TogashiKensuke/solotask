// Google Analytics 4 の設定とユーティリティ関数

// Google Analytics の初期化
export const initGA = () => {
  if (typeof window !== 'undefined') {
    console.log('Initializing Google Analytics...');
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() {
      window.dataLayer.push(arguments);
    };

    window.gtag('js', new Date());
    window.gtag('config', 'G-LV9YYNMZKY', {
      page_title: document.title,
      page_location: window.location.href,
    });
    console.log('Google Analytics initialized successfully');
  }
};

// ページビューのトラッキング
export const trackPageView = (url: string) => {
  if (typeof window !== 'undefined' && window.gtag) {
    console.log('Tracking page view:', url);
    window.gtag('config', 'G-LV9YYNMZKY', {
      page_path: url,
    });
  }
};

// イベントのトラッキング
export const trackEvent = (action: string, category: string, label?: string, value?: number) => {
  if (typeof window !== 'undefined' && window.gtag) {
    console.log('Tracking event:', { action, category, label, value });
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
      value: value,
    });
  }
};

// カスタムイベントのトラッキング
export const trackCustomEvent = (eventName: string, parameters?: Record<string, any>) => {
  if (typeof window !== 'undefined' && window.gtag) {
    console.log('Tracking custom event:', eventName, parameters);
    window.gtag('event', eventName, parameters);
  }
};
