import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RideDetails } from '../types';
import Map from './Map';
import { GoogleGenAI } from "@google/genai";

interface PlanRidePageProps {
  onPlanRide: (rideDetails: RideDetails) => void;
}

const REALISTIC_MOCK_LOCATIONS: string[] = [
  // Mumbai
  "Chhatrapati Shivaji Maharaj International Airport, Mumbai",
  "Bandra Kurla Complex, Mumbai",
  "Andheri Station, Mumbai",
  "Dadar, Mumbai",
  "Juhu Beach, Mumbai",
  "Marine Drive, Mumbai",
  "Gateway of India, Mumbai",
  "Colaba Causeway, Mumbai",
  // Delhi
  "Indira Gandhi International Airport, Delhi",
  "Connaught Place, Delhi",
  "India Gate, Delhi",
  "Qutub Minar, Delhi",
  "South Extension, Delhi",
  "Hauz Khas Village, Delhi",
  "New Delhi Railway Station, Delhi",
  "Chandni Chowk, Delhi",
  // Bangalore
  "Kempegowda International Airport, Bangalore",
  "Koramangala, Bangalore",
  "Indiranagar, Bangalore",
  "MG Road, Bangalore",
  "Lalbagh Botanical Garden, Bangalore",
  "Bangalore Palace, Bangalore",
  "Whitefield, Bangalore",
  // Chennai
  "Chennai International Airport, Chennai",
  "T. Nagar, Chennai",
  "Marina Beach, Chennai",
  "Adyar, Chennai",
  "Guindy, Chennai",
];

const getMockSuggestions = (query: string): string[] => {
  if (!query) return [];
  const lowerCaseQuery = query.toLowerCase();
  return REALISTIC_MOCK_LOCATIONS.filter(location =>
    location.toLowerCase().includes(lowerCaseQuery)
  ).slice(0, 5); // Return top 5 matches
};


const PlanRidePage: React.FC<PlanRidePageProps> = ({ onPlanRide }) => {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [error, setError] = useState('');
  const [showMap, setShowMap] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [userLocation, setUserLocation] = useState<{latitude: number, longitude: number} | null>(null);

  const [fromSuggestions, setFromSuggestions] = useState<string[]>([]);
  const [toSuggestions, setToSuggestions] = useState<string[]>([]);
  const [activeInput, setActiveInput] = useState<'from' | 'to' | null>(null);
  
  const fromRef = useRef<HTMLInputElement>(null);
  const toRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Error getting user location:", error);
        }
      );
    }
  }, []);

  useEffect(() => {
    if (from && to) {
      setShowMap(true);
    } else {
      setShowMap(false);
    }
  }, [from, to]);
  
  const debouncedFetchSuggestions = useCallback((value: string, field: 'from' | 'to') => {
    const handler = setTimeout(() => {
      if (value.trim()) {
        const suggestions = getMockSuggestions(value);
        if (field === 'from') setFromSuggestions(suggestions);
        else setToSuggestions(suggestions);
      } else {
        if (field === 'from') setFromSuggestions([]);
        else setToSuggestions([]);
      }
    }, 200); // Reduced delay for faster feedback

    return () => clearTimeout(handler);
  }, []);

  useEffect(() => {
     if(activeInput === 'from') debouncedFetchSuggestions(from, 'from');
  }, [from, activeInput, debouncedFetchSuggestions]);

  useEffect(() => {
    if(activeInput === 'to') debouncedFetchSuggestions(to, 'to');
  }, [to, activeInput, debouncedFetchSuggestions]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (fromRef.current && !fromRef.current.contains(event.target as Node) && toRef.current && !toRef.current.contains(event.target as Node)) {
            setActiveInput(null);
        }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);


  const handleProceed = async () => {
    if (!from || !to) {
      setError('Please enter both pickup and destination.');
      return;
    }
    if (from.toLowerCase() === to.toLowerCase()) {
      setError('Pickup and destination cannot be the same.');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: `What is the driving distance in kilometers between "${from}" and "${to}"? Please provide only the number of kilometers, for example: 12.3`,
        config: {
          tools: [{googleMaps: {}}],
          toolConfig: userLocation ? {
            retrievalConfig: {
              latLng: {
                latitude: userLocation.latitude,
                longitude: userLocation.longitude,
              },
            },
          } : undefined,
        },
      });

      const text = response.text;
      const distanceMatch = text.match(/(\d+(\.\d+)?)/);

      if (distanceMatch && distanceMatch[0]) {
        const distance = parseFloat(parseFloat(distanceMatch[0]).toFixed(1));
        onPlanRide({ from, to, distance });
      } else {
        setError("Could not determine the distance. Please try different locations.");
      }
    } catch (e) {
      console.error(e);
      setError("An error occurred while calculating the distance. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSuggestionClick = (suggestion: string, field: 'from' | 'to') => {
    if (field === 'from') {
      setFrom(suggestion);
      setFromSuggestions([]);
    } else {
      setTo(suggestion);
      setToSuggestions([]);
    }
    setActiveInput(null);
  };

  const renderSuggestions = (suggestions: string[], field: 'from' | 'to') => {
    if (!activeInput || activeInput !== field || suggestions.length === 0) return null;
    
    return (
        <ul className="absolute z-10 w-full mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg max-h-48 overflow-y-auto">
            {suggestions.map((s, index) => (
                <li 
                    key={index}
                    onClick={() => handleSuggestionClick(s, field)}
                    className="px-4 py-2 cursor-pointer hover:bg-zinc-100 text-sm"
                >
                    {s}
                </li>
            ))}
        </ul>
    );
  };
  
  const loadingSpinner = (
    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
  );

  return (
    <div className="w-full max-w-sm mx-auto flex flex-col">
      <h1 className="text-3xl font-bold mb-6 text-center">Plan Your Ride</h1>
      <div className="w-full space-y-4">
        <div className="relative">
          <div className="absolute left-4 top-9 w-px bg-zinc-300 border-l border-dashed" style={{ height: 'calc(100% - 4.5rem)'}}></div>
          <div className="relative mb-2" ref={fromRef}>
            <label htmlFor="from" className="pl-9 text-xs font-semibold text-zinc-500">FROM</label>
            <input
              id="from"
              type="text"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              onFocus={() => setActiveInput('from')}
              placeholder="Pickup Location"
              className="block w-full pl-9 pr-4 py-2 bg-transparent border-none focus:ring-0 sm:text-sm placeholder-zinc-400"
              autoComplete="off"
            />
            <div className="absolute left-2.5 top-1/2 mt-1 h-3 w-3 bg-white border-2 border-black rounded-full"></div>
            {renderSuggestions(fromSuggestions, 'from')}
          </div>
          <hr className="border-zinc-200" />
          <div className="relative mt-2" ref={toRef}>
             <label htmlFor="to" className="pl-9 text-xs font-semibold text-zinc-500">TO</label>
            <input
              id="to"
              type="text"
              value={to}
              onChange={(e) => setTo(e.target.value)}
              onFocus={() => setActiveInput('to')}
              placeholder="Destination"
              className="block w-full pl-9 pr-4 py-2 bg-transparent border-none focus:ring-0 sm:text-sm placeholder-zinc-400"
              autoComplete="off"
            />
            <div className="absolute left-2.5 top-1/2 mt-1 h-3 w-3 bg-black rounded-full"></div>
            {renderSuggestions(toSuggestions, 'to')}
          </div>
        </div>

        <div className={`transition-all duration-500 ease-in-out ${showMap ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'} overflow-hidden`}>
          {showMap && <Map mode="routePreview" />}
        </div>
        
        {error && <p className="text-red-500 text-sm text-center">{error}</p>}

        <button
          onClick={handleProceed}
          disabled={isLoading}
          className="w-full py-3 px-4 border border-transparent rounded-xl shadow-lg text-sm font-bold text-white bg-black hover:bg-zinc-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-black disabled:bg-zinc-500 flex items-center justify-center transition-all"
        >
          {isLoading ? (
            <>
              {loadingSpinner}
              Calculating Distance...
            </>
          ) : 'See Ride Options'}
        </button>
      </div>
    </div>
  );
};

export default PlanRidePage;