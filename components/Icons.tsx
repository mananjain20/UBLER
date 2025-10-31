import React from 'react';

export const UserIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
  </svg>
);

export const MailIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
  </svg>
);

export const LockIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
  </svg>
);

export const PhoneIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.518.91a15.002 15.002 0 006.591 6.591l.91-1.518a1 1 0 011.06-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
  </svg>
);

export const MapPinIcon: React.FC<{className?: string, color?: string}> = ({className, color = 'currentColor'}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill={color} className={className}>
    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
  </svg>
);

export const MapCarIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s16.67 13 17.5 13s1.5.67 1.5 1.5S18.33 16 17.5 16zM5 11l1.5-4.5h11L19 11H5z"/>
  </svg>
);

export const CashIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M8.433 7.418c.158-.103.346-.196.567-.267v1.698a2.5 2.5 0 00-.567-.267C8.07 8.488 8 8.731 8 9c0 .269.07.512.218.682.148.17.356.29.582.318V11a2.5 2.5 0 00.567.267c.22.07.408.163.567.267.16.103.3.24.418.404.118.163.182.358.182.571 0 .22-.06.425-.182.613-.122.188-.28.347-.47.468a2.15 2.15 0 01-.67.268v.654a3.5 3.5 0 00.67-.268 2.5 2.5 0 001.034-2.288c0-.36-.07-.69-.208-1.002a2.15 2.15 0 00-.582-.772V8.04a2.5 2.5 0 00.582-.772c.138-.312.208-.642.208-1.002 0-.362-.07-.695-.21-1.008-.14-.313-.33-.586-.57-.818a2.5 2.5 0 00-.818-.57c-.322-.14-.68-.21-1.07-.21-1.05 0-1.906.353-2.515 1.06a3.28 3.28 0 00-.89 2.44c0 .35.07.67.208.972.14.302.33.565.57.788z"/>
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-13a.75.75 0 00-1.5 0v1.563c-.533.09-1.04.28-1.486.543a.75.75 0 10.58 1.392c.422-.248.89-.434-1.406-.52V9.59a.75.75 0 001.5 0V8.03c.533-.09 1.04-.28 1.486-.543a.75.75 0 10-.58-1.392c-.422.248-.89.434-1.406.52V5z" clipRule="evenodd"/>
  </svg>
);

export const CardIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor">
    <path d="M4 4a2 2 0 00-2 2v8a2 2 0 002 2h12a2 2 0 002-2V8a2 2 0 00-2-2h-5L9 4H4z"/>
    <path d="M18 9H2v1h16V9z"/>
  </svg>
);

export const SendIcon: React.FC<{className?: string}> = ({className}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
  </svg>
);

export const StarIcon: React.FC<{className?: string; filled: boolean}> = ({className, filled}) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
      className={`${filled ? 'text-yellow-400' : 'text-zinc-300'}`}
    />
  </svg>
);

const iconProps = {
  viewBox: "0 0 24 24",
  fill: "currentColor",
  className: "w-full h-full"
};

export const BikeIcon = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg">
    <path d="M15.5 5.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm-3.13 8.75c-.39-.39-1.02-.39-1.41 0l-1.41 1.41c-.39.39-.39 1.02 0 1.41l3.54 3.54c.39.39 1.02.39 1.41 0l3.54-3.54c.39-.39.39-1.02 0-1.41l-1.41-1.41c-.39-.39-1.02-.39-1.41 0L13.5 16.25l-1.13-1.13zM6.5 11.5c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
  </svg>
);

export const AutoIcon = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg">
    <path d="M18.5 3H5.5C4.67 3 4 3.67 4 4.5v9c0 .83.67 1.5 1.5 1.5H6v2H4v2h2.5c1.38 0 2.5-1.12 2.5-2.5V15h4v-2.5c0-1.38 1.12-2.5 2.5-2.5H19V5l-4-2zM6 13.5c-.83 0-1.5-.67-1.5-1.5S5.17 10.5 6 10.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm11-1c-.83 0-1.5-.67-1.5-1.5S16.17 9.5 17 9.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
  </svg>
);

export const CarEconomyIcon = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5S16.67 13 17.5 13s1.5.67 1.5 1.5S18.33 16 17.5 16zM5 11l1.5-4.5h11L19 11H5z" />
  </svg>
);

export const CarPremiumIcon = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg">
    <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5S16.67 13 17.5 13s1.5.67 1.5 1.5S18.33 16 17.5 16zM5 11l1.5-4.5h11L19 11H5z" />
    <path d="m12 1-1 1 2 2-2 2 1 1 3-3z"/>
  </svg>
);

export const CarExcelIcon = () => (
  <svg {...iconProps} xmlns="http://www.w3.org/2000/svg">
    <path d="M21 13v-1c0-2.21-1.79-4-4-4H7c-2.21 0-4 1.79-4 4v1h2v-1c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2v1h2zm-2 2H5v4c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2v-4zM7.5 17c-.83 0-1.5-.67-1.5-1.5S6.67 14 7.5 14s1.5.67 1.5 1.5S8.33 17 7.5 17zm9 0c-.83 0-1.5-.67-1.5-1.5S15.67 14 16.5 14s1.5.67 1.5 1.5S17.33 17 16.5 17z" />
  </svg>
);