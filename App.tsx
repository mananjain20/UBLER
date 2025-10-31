import React, { useState, useCallback } from 'react';
import { Page, UserDetails, RideDetails, RideOption } from './types';
import BootingPage from './components/BootingPage';
import LoginPage from './components/LoginPage';
import PlanRidePage from './components/PlanRidePage';
import RideSelectionPage from './components/RideSelectionPage';
import PaymentPage from './components/PaymentPage';
import DriverTrackingPage from './components/DriverTrackingPage';
import FeedbackPage from './components/FeedbackPage';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>(Page.Booting);
  const [user, setUser] = useState<UserDetails | null>(null);
  const [ride, setRide] = useState<RideDetails | null>(null);
  const [selectedRide, setSelectedRide] = useState<RideOption | null>(null);

  const handleStartBooking = useCallback(() => {
    setCurrentPage(Page.Login);
  }, []);

  const handleAuthSuccess = useCallback((userDetails: UserDetails) => {
    setUser(userDetails);
    setCurrentPage(Page.PlanRide);
  }, []);

  const handlePlanRide = useCallback((rideDetails: RideDetails) => {
    setRide(rideDetails);
    setCurrentPage(Page.SelectRide);
  }, []);

  const handleRideSelection = useCallback((rideOption: RideOption) => {
    setSelectedRide(rideOption);
    setCurrentPage(Page.Payment);
  }, []);
  
  const handleBookingConfirmed = useCallback(() => {
    setCurrentPage(Page.DriverTracking);
  }, []);

  const handleRideComplete = useCallback(() => {
    setCurrentPage(Page.Feedback);
  }, []);

  const handleReset = useCallback(() => {
    setUser(null);
    setRide(null);
    setSelectedRide(null);
    setCurrentPage(Page.Booting);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case Page.Booting:
        return <BootingPage onStartBooking={handleStartBooking} />;
      case Page.Login:
        return <LoginPage onLogin={handleAuthSuccess} />;
      case Page.PlanRide:
        return <PlanRidePage onPlanRide={handlePlanRide} />;
      case Page.SelectRide:
        if (!ride) return <PlanRidePage onPlanRide={handlePlanRide} />; // Fallback
        return <RideSelectionPage rideDetails={ride} onSelectRide={handleRideSelection} />;
      case Page.Payment:
        if (!ride || !selectedRide) return <BootingPage onStartBooking={handleStartBooking}/>; // Fallback
        return <PaymentPage rideDetails={ride} selectedRide={selectedRide} onBookingConfirmed={handleBookingConfirmed} />;
      case Page.DriverTracking:
        if (!ride || !selectedRide) return <BootingPage onStartBooking={handleStartBooking}/>; // Fallback
        return <DriverTrackingPage rideDetails={ride} selectedRide={selectedRide} onRideComplete={handleRideComplete} />;
      case Page.Feedback:
        return <FeedbackPage onSubmit={handleReset} />;
      default:
        return <BootingPage onStartBooking={handleStartBooking} />;
    }
  };

  return (
    <div className="min-h-screen text-black flex items-center justify-center p-4">
      <div className="w-full max-w-md mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8 relative overflow-hidden">
        {renderPage()}
      </div>
    </div>
  );
};

export default App;