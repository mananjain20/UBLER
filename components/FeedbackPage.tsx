import React, { useState } from 'react';
import { StarIcon } from './Icons';

interface FeedbackPageProps {
  onSubmit: () => void;
}

const FeedbackPage: React.FC<FeedbackPageProps> = ({ onSubmit }) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      onSubmit();
    }, 1500);
  };

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col items-center text-center">
      <h1 className="text-3xl font-bold mb-2">How was your ride?</h1>
      <p className="text-zinc-500 mb-6">Your feedback helps us improve.</p>

      <div className="flex space-x-2 mb-6">
        {[1, 2, 3, 4, 5].map((star) => (
          <button key={star} onClick={() => setRating(star)} className="focus:outline-none">
            <StarIcon className="w-10 h-10 transition-transform transform hover:scale-110" filled={star <= rating} />
          </button>
        ))}
      </div>

      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        placeholder="Add a comment (optional)..."
        className="w-full h-24 p-3 bg-zinc-50 border border-zinc-300 rounded-lg shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black sm:text-sm transition-colors mb-6"
      />

      <button
        onClick={handleSubmit}
        disabled={isSubmitting || rating === 0}
        className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-zinc-400 disabled:cursor-not-allowed flex items-center justify-center"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Submitting...
          </>
        ) : (
          'Submit Feedback'
        )}
      </button>
      <button
        onClick={onSubmit}
        className="mt-4 text-sm text-zinc-500 hover:text-black"
      >
        Skip for now
      </button>
    </div>
  );
};

export default FeedbackPage;
