import React from 'react';

const RobotIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="1.5" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    {...props}
  >
    <path d="M12 8V4H8" />
    <rect x="4" y="12" width="16" height="8" rx="2" />
    <path d="M4 14H2" />
    <path d="M20 14H22" />
    <path d="M15 12V6.5A2.5 2.5 0 0 0 12.5 4h-1A2.5 2.5 0 0 0 9 6.5V12" />
    <circle cx="8.5" cy="8.5" r=".5" fill="currentColor"/>
    <circle cx="15.5" cy="8.5" r=".5" fill="currentColor"/>
  </svg>
);

export default RobotIcon;
