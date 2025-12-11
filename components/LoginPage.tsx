import React, { useState, useEffect } from 'react';
import { UserDetails } from '../types';
import { MailIcon, LockIcon } from './Icons';

interface LoginPageProps {
  onLogin: (userDetails: UserDetails) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const [step, setStep] = useState<'login' | 'otp'>('login');
  const [isMounted, setIsMounted] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Invalid email format. Please enter a valid email address.');
      return;
    }
    if (!password) {
        setError('Password is required.');
        return;
    }

    setIsLoading(true);
    // Simulate API call to send OTP
    setTimeout(() => {
      const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setGeneratedOtp(newOtp);
      setIsLoading(false);
      setStep('otp');
    }, 1000);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (otp !== generatedOtp) {
      setError('Incorrect OTP. Please try again.');
      return;
    }

    setIsLoading(true);
    // Simulate successful verification
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
      setTimeout(() => {
        onLogin({ name: email.split('@')[0], email });
      }, 2000);
    }, 1000);
  };
  
  const handleBackToLogin = () => {
    setOtp('');
    setPassword('');
    setGeneratedOtp('');
    setError('');
    setStep('login');
  };

  const animationClass = (delay: string) => 
    `transition-all transform duration-500 ${delay} ${isMounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`;
    
  const inputWrapperClass = "relative mb-4";
  const inputClass = "w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-300 rounded-lg shadow-sm placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-black sm:text-sm transition-colors";
  const iconClass = "absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-zinc-400";
  
  const loadingSpinner = (
    <>
      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
      </svg>
      Processing...
    </>
  );

  if (isSuccess) {
    return (
        <div className="flex flex-col items-center justify-center text-center py-8">
            <h1 className="text-2xl font-bold mb-2">Verification successful</h1>
            <p className="text-zinc-600 text-lg">Welcome to TripGo</p>
        </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center">
      <h1 className={`text-2xl font-bold tracking-widest text-zinc-500 mb-2 ${animationClass('delay-100')}`}>TripGo</h1>
      <h2 className={`text-3xl font-bold text-black mb-8 ${animationClass('delay-200')}`}>
        {step === 'login' ? 'Login or Sign Up' : 'Verify Your Account'}
      </h2>

      {step === 'otp' && (
        <>
          <p className={`text-center text-zinc-600 mb-4 ${animationClass('delay-250')}`}>
            Enter the OTP shown below to continue.
          </p>
          <div className={`w-full my-4 p-3 bg-zinc-100 border border-dashed border-zinc-300 rounded-lg text-center ${animationClass('delay-300')}`}>
            <p className="text-sm text-zinc-500">Your One-Time Password is:</p>
            <p className="text-3xl font-bold tracking-widest text-black mt-1">{generatedOtp}</p>
          </div>
        </>
      )}

      <form onSubmit={step === 'login' ? handleSendOtp : handleVerifyOtp} className="w-full">
        <div className={animationClass(step === 'login' ? 'delay-300' : 'delay-400')}>
            {step === 'login' ? (
                <>
                    <div className={inputWrapperClass}>
                        <MailIcon className={iconClass} />
                        <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Email Address"
                        className={inputClass}
                        aria-label="Email Address"
                        autoComplete="email"
                        />
                    </div>
                     <div className={inputWrapperClass}>
                        <LockIcon className={iconClass} />
                        <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Password"
                        className={inputClass}
                        aria-label="Password"
                        autoComplete="current-password"
                        />
                    </div>
                </>
            ) : (
                <div className={`${inputWrapperClass} mt-4`}>
                    <LockIcon className={iconClass} />
                    <input
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder="6-Digit OTP"
                    className={inputClass}
                    aria-label="OTP"
                    maxLength={6}
                    autoComplete="one-time-code"
                    />
                </div>
            )}
        </div>

        {error && <p className="text-red-500 text-sm text-center mb-4">{error}</p>}

        <div className={animationClass(step === 'login' ? 'delay-400' : 'delay-500')}>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-zinc-500 flex items-center justify-center transition-all"
          >
            {isLoading ? loadingSpinner : (step === 'login' ? 'Send OTP' : 'Verify & Proceed')}
          </button>
        </div>
      </form>
       {step === 'otp' && !isLoading && (
        <div className={`mt-8 text-sm ${animationClass('delay-600')}`}>
          <button onClick={handleBackToLogin} className="font-medium text-black hover:underline">
            Go Back
          </button>
        </div>
      )}
    </div>
  );
};

export default LoginPage;