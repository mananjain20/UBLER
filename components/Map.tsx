import React from 'react';
import { MapPinIcon, MapCarIcon } from './Icons';

interface MapProps {
  mode: 'routePreview' | 'driverTracking';
  carPosition?: { x: number; y: number };
}

const Map: React.FC<MapProps> = ({ mode, carPosition }) => {
  return (
    <div className="w-full aspect-video bg-zinc-100 rounded-lg overflow-hidden relative">
      <svg width="100%" height="100%" viewBox="0 0 300 170">
        {/* Map Background Grid */}
        <defs>
          <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(0,0,0,0.07)" strokeWidth="1"/>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
        <rect width="100%" height="100%" fill="rgba(244, 244, 245, 0.5)" />
        
        {/* Route Path */}
        {mode === 'routePreview' && (
           <path d="M 50 120 C 100 120, 150 50, 250 50" stroke="#000" strokeWidth="3" fill="none" strokeDasharray="6" />
        )}
        {mode === 'driverTracking' && (
           <path d="M 0 40 C 80 40, 150 110, 240 110" stroke="#000" strokeWidth="3" fill="none" strokeDasharray="6" />
        )}
        
        {/* Pins */}
        {mode === 'routePreview' && (
          <>
            <g transform="translate(45, 100)">
              <MapPinIcon className="w-8 h-8" color="#10B981"/>
            </g>
            <g transform="translate(245, 30)">
               <MapPinIcon className="w-8 h-8" color="#EF4444"/>
            </g>
          </>
        )}

         {mode === 'driverTracking' && (
          <>
            {carPosition && (
              <g transform={`translate(${carPosition.x - 12}, ${carPosition.y - 12})`}>
                <MapCarIcon className="w-6 h-6 text-black" />
              </g>
            )}
             <g transform="translate(235, 90)">
              <MapPinIcon className="w-8 h-8" color="#10B981"/>
            </g>
          </>
        )}
      </svg>
    </div>
  );
};

export default Map;