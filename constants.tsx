import React from 'react';
import { RideOption } from './types';
import { BikeIcon, AutoIcon, CarEconomyIcon, CarPremiumIcon, CarExcelIcon } from './components/Icons';

export const RIDE_OPTIONS: RideOption[] = [
  {
    id: 'bike',
    name: 'Bike',
    description: 'Quick and affordable for solo trips.',
    ratePerKm: 22,
    icon: <BikeIcon />,
  },
  {
    id: 'auto',
    name: 'Auto',
    description: 'Economical and convenient for short distances.',
    ratePerKm: 35,
    icon: <AutoIcon />,
  },
  {
    id: 'car-economy',
    name: 'Car Economy',
    description: 'Comfortable sedans for everyday rides.',
    ratePerKm: 50,
    icon: <CarEconomyIcon />,
  },
  {
    id: 'car-premium',
    name: 'Car Premium',
    description: 'Premium cars with top-rated drivers.',
    ratePerKm: 75,
    icon: <CarPremiumIcon />,
  },
  {
    id: 'car-excel',
    name: 'Car Excel',
    description: 'Spacious SUVs for groups and luggage.',
    ratePerKm: 90,
    icon: <CarExcelIcon />,
  },
];