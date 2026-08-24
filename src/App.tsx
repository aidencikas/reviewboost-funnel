import { useState, useCallback } from 'react';
import { I18nProvider } from './i18n';
import { RatingPage } from './pages/RatingPage';
import { FeedbackPage } from './pages/FeedbackPage';
import { ThankYou } from './components/ThankYou';
import { Watermark } from './components/Watermark';
import { businessConfig } from './config/businessConfig';

type AppPage = 'RATING' | 'FEEDBACK' | 'THANK_YOU';

function AppInner() {
  const [page, setPage] = useState<AppPage>('RATING');
  const [rating, setRating] = useState(0);

  const handleRatingSelect = useCallback((stars: number) => {
    if (stars === 5) {
      // 5 stars → redirect to Google Review page
      window.location.href = businessConfig.googleReviewUrl;
      return;
    }
    // 1–4 stars → go to private feedback
    setRating(stars);
    setPage('FEEDBACK');
  }, []);

  const handleFeedbackSubmit = useCallback((_text: string) => {
    // Architecture ready for real backend swap later
    // submitFeedback(text) could call Supabase, Formspree, etc.
    setPage('THANK_YOU');
  }, []);

  const handleBack = useCallback(() => {
    setPage('RATING');
    setRating(0);
  }, []);

  return (
    <div className="relative flex flex-col min-h-dvh">
      <Watermark />
      <div className="relative z-10 flex-1 flex flex-col">
        {page === 'RATING' && (
          <RatingPage onSelect={handleRatingSelect} />
        )}
        {page === 'FEEDBACK' && (
          <FeedbackPage
            rating={rating}
            onSubmit={handleFeedbackSubmit}
            onBack={handleBack}
          />
        )}
        {page === 'THANK_YOU' && <ThankYou />}
      </div>
    </div>
  );
}

function App() {
  return (
    <I18nProvider>
      <AppInner />
    </I18nProvider>
  );
}

export default App;
