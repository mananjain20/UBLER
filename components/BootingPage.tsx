import React, { useEffect, useState } from 'react';

interface BootingPageProps {
  onStartBooking: () => void;
}

const BootingPage: React.FC<BootingPageProps> = ({ onStartBooking }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const timers = [
      setTimeout(() => setStep(1), 100),
      setTimeout(() => setStep(2), 250),
      setTimeout(() => setStep(3), 400),
      setTimeout(() => setStep(4), 550),
      setTimeout(() => setStep(5), 750),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  const getAnimationClass = (s: number) => 
    `inline-block transition-all duration-500 ease-out ${step >= s ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`;

  return (
    <div className="flex flex-col items-center justify-center text-center overflow-hidden py-8">
      <h2 className="text-xl font-semibold text-zinc-500 tracking-widest mb-2">TripGo</h2>
      <h1 className="text-4xl md:text-5xl font-bold text-black mb-12">
        <span className={getAnimationClass(1)}>Where</span>{' '}
        <span className={getAnimationClass(2)}>are</span>{' '}
        <span className={getAnimationClass(3)}>you</span>{' '}
        <span className={getAnimationClass(4)}>going?</span>
      </h1>
      <div className={`transition-all duration-500 delay-200 ease-out ${step >= 5 ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
        <button
          onClick={onStartBooking}
          className="px-10 py-3 bg-black text-white font-bold rounded-xl shadow-lg hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-black focus:ring-opacity-50 focus:ring-offset-2 transition-all transform hover:scale-105"
        >
          Start Booking
        </button>
      </div>
    </div>
  );
};

export default BootingPage;