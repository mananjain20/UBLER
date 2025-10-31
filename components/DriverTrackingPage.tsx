import React, { useState, useEffect } from 'react';
import { RideDetails, RideOption } from '../types';
import Map from './Map';

interface DriverTrackingPageProps {
  rideDetails: RideDetails;
  selectedRide: RideOption;
  onRideComplete: () => void;
}

// Function to get a point on a cubic bezier curve
const getPointOnBezier = (t: number, p0: number, p1: number, p2: number, p3: number) => {
  const cX = 3 * (p1 - p0);
  const bX = 3 * (p2 - p1) - cX;
  const aX = p3 - p0 - cX - bX;
  const x = aX * t * t * t + bX * t * t + cX * t;
  return x + p0;
};

const DriverTrackingPage: React.FC<DriverTrackingPageProps> = ({ rideDetails, selectedRide, onRideComplete }) => {
  const [progress, setProgress] = useState(0);

  const duration = 7000; // 7 seconds for the animation
  const isArrived = progress >= 100;

  useEffect(() => {
    if (progress < 100) {
      const interval = setInterval(() => {
        setProgress(prev => Math.min(prev + 100 / (duration / 100), 100));
      }, 100);
      return () => clearInterval(interval);
    }
  }, [progress]);
  
  const p0 = { x: 0, y: 40 };
  const p1 = { x: 80, y: 40 };
  const p2 = { x: 150, y: 110 };
  const p3 = { x: 240, y: 110 };
  
  const t = progress / 100;
  const carX = getPointOnBezier(t, p0.x, p1.x, p2.x, p3.x);
  const carY = getPointOnBezier(t, p0.y, p1.y, p2.y, p3.y);
  
  const totalFare = rideDetails.distance * selectedRide.ratePerKm;

  return (
    <div className="w-full max-w-sm mx-auto text-center relative">
        <h1 className="text-2xl font-bold mb-1">
            {isArrived ? 'Driver has Arrived' : 'Driver is on the way'}
        </h1>
        <p className="text-zinc-500 mb-4 font-semibold text-lg">
            {isArrived ? `Please meet at your pickup location.` : 'Arriving in ~3 minutes'}
        </p>
      
        <div className="rounded-xl overflow-hidden border-2 border-zinc-200 shadow-md mb-6">
            <Map mode="driverTracking" carPosition={{ x: carX, y: carY }} />
        </div>
        
        <div className="bg-zinc-50 border border-zinc-200 rounded-xl p-4 space-y-2 text-left text-sm">
            <div className="flex justify-between items-center">
                <span className="font-medium text-gray-600">Total Fare:</span>
                <span className="font-bold text-base">₹{totalFare.toFixed(2)}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="font-medium text-gray-600">Vehicle:</span>
                <span className="font-bold">{selectedRide.name}</span>
            </div>
             <div className="flex justify-between items-center">
                <span className="font-medium text-gray-600">Driver:</span>
                <span className="font-bold">Ravi Kumar</span>
            </div>
        </div>

        <div className={`transition-all duration-500 mt-6 ${isArrived ? 'opacity-100 max-h-40' : 'opacity-0 max-h-0 pointer-events-none'}`}>
            {isArrived && (
                 <button
                    onClick={onRideComplete}
                    className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black"
                >
                    Rate Your Ride
                </button>
            )}
        </div>
    </div>
  );
};

export default DriverTrackingPage;