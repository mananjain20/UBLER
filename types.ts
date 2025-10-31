import React from 'react';

export enum Page {
  Booting,
  Login,
  PlanRide,
  SelectRide,
  Payment,
  DriverTracking,
  Feedback,
}

export interface UserDetails {
  name: string;
  email: string;
}

export interface RideDetails {
  from: string;
  to: string;
  distance: number;
}

export interface RideOption {
  id: string;
  name:string;
  description: string;
  ratePerKm: number;
  icon: React.ReactNode;
}

export interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  loading?: boolean;
}