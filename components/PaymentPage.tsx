import React, { useState } from 'react';
import { RideDetails, RideOption } from '../types';
import { CashIcon, CardIcon } from './Icons';

interface PaymentPageProps {
  rideDetails: RideDetails;
  selectedRide: RideOption;
  onBookingConfirmed: () => void;
}

const PaymentPage: React.FC<PaymentPageProps> = ({ rideDetails, selectedRide, onBookingConfirmed }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'online' | null>(null);

  const totalFare = rideDetails.distance * selectedRide.ratePerKm;

  const handlePayment = (method: 'cash' | 'online') => {
    setPaymentMethod(method);
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      onBookingConfirmed();
    }, 1500);
  };

  const PaymentButton: React.FC<{ title: string, subtitle: string, icon: React.ReactNode, method: 'cash' | 'online' }> = ({ title, subtitle, icon, method }) => (
    <button
      onClick={() => handlePayment(method)}
      disabled={isProcessing}
      className="w-full text-left p-4 border rounded-xl text-black bg-white hover:bg-zinc-50 hover:border-zinc-400 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-zinc-200 disabled:cursor-wait flex items-center transition-all border-zinc-200"
    >
      <div className="w-8 h-8 mr-4 text-zinc-600">{icon}</div>
      <div className="flex-grow">
        <span className="font-bold">{title}</span>
        <span className="block text-sm text-zinc-500">{subtitle}</span>
      </div>
      {isProcessing && paymentMethod === method && (
         <svg className="animate-spin h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
      )}
    </button>
  );

  return (
    <div className="w-full max-w-sm mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Confirm & Pay</h1>
      <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-3 mb-8">
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-600">Ride Type:</span>
          <span className="font-bold">{selectedRide.name}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="font-medium text-gray-600">Distance:</span>
          <span className="font-bold">{rideDetails.distance} km</span>
        </div>
        <hr className="border-zinc-200" />
        <div className="flex justify-between items-center text-xl">
          <span className="font-semibold">Total Fare:</span>
          <span className="font-extrabold">₹{totalFare.toFixed(2)}</span>
        </div>
      </div>
      
      <h2 className="text-lg font-semibold mb-3 text-center">Choose Payment Method</h2>
      <div className="space-y-3">
        <PaymentButton title="Cash" subtitle="Pay directly to the driver" icon={<CashIcon/>} method="cash" />
        <PaymentButton title="Online Payment" subtitle="UPI, Card, etc." icon={<CardIcon/>} method="online" />
      </div>
    </div>
  );
};

export default PaymentPage;