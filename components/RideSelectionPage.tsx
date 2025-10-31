import React, { useState, useMemo } from 'react';
import { RideDetails, RideOption } from '../types';
import { RIDE_OPTIONS } from '../constants';

interface RideSelectionPageProps {
  rideDetails: RideDetails;
  onSelectRide: (rideOption: RideOption) => void;
}

const RideSelectionPage: React.FC<RideSelectionPageProps> = ({ rideDetails, onSelectRide }) => {
  const [selectedId, setSelectedId] = useState<string | null>(RIDE_OPTIONS[0].id);

  const selectedRide = useMemo(() => {
    return RIDE_OPTIONS.find(option => option.id === selectedId);
  }, [selectedId]);

  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold mb-1 text-center">Choose Your Ride</h1>
      <p className="text-center text-zinc-500 mb-6">For a {rideDetails.distance} km trip from {rideDetails.from} to {rideDetails.to}</p>
      
      <div className="space-y-3 mb-6">
        {RIDE_OPTIONS.map((option) => {
          const totalFare = rideDetails.distance * option.ratePerKm;
          return (
            <div
              key={option.id}
              onClick={() => setSelectedId(option.id)}
              className={`flex items-center p-3 border rounded-xl cursor-pointer transition-all duration-300 ${
                selectedId === option.id
                  ? 'bg-zinc-50 border-black ring-2 ring-black ring-offset-2'
                  : 'bg-white text-black border-zinc-200 hover:border-zinc-400 hover:bg-zinc-50'
              }`}
            >
              <div className="w-12 h-12 flex-shrink-0 mr-4 flex items-center justify-center">{option.icon}</div>
              <div className="flex-grow">
                <h3 className="font-bold">{option.name}</h3>
                <p className="text-sm opacity-80">{option.description}</p>
              </div>
              <div className="text-right ml-4">
                  <p className="font-bold">₹{totalFare.toFixed(2)}</p>
                  <p className="text-xs opacity-70">estimated fare</p>
              </div>
            </div>
          );
        })}
      </div>
      
      <button
        onClick={() => {
          if (selectedRide) {
            onSelectRide(selectedRide);
          }
        }}
        disabled={!selectedRide}
        className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-zinc-400 disabled:cursor-not-allowed"
      >
        Book {selectedRide ? selectedRide.name : 'Ride'}
      </button>
    </div>
  );
};

export default RideSelectionPage;