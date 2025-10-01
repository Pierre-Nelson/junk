import { Language } from "../App";
import { getTranslation } from "../translations";

interface LogoProps {
  language: Language;
}

export default function Logo({ language }: LogoProps) {
  const t = getTranslation(language);
  return (
    <div className="flex flex-col items-center space-y-4 p-8">
      {/* Logo with Company Name - Horizontal Layout with reduced spacing */}
      <div className="flex items-center space-x-4">
        {/* Sophisticated Neural Network Logo - No background */}
        <div className="w-20 h-20 flex items-center justify-center">
          <svg 
            width="80" 
            height="80" 
            viewBox="0 0 80 80" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="drop-shadow-lg"
          >
            {/* Central hub representing "Bench" - stable foundation */}
            <circle cx="40" cy="40" r="8" fill="#475569" opacity="0.9"/>
            <circle cx="40" cy="40" r="5" fill="#0891b2" opacity="0.7"/>
            
            {/* Outer network nodes representing "Hustle" - dynamic connections */}
            <circle cx="20" cy="20" r="4" fill="#0891b2" opacity="0.8"/>
            <circle cx="60" cy="20" r="4" fill="#475569" opacity="0.8"/>
            <circle cx="20" cy="60" r="4" fill="#475569" opacity="0.8"/>
            <circle cx="60" cy="60" r="4" fill="#0891b2" opacity="0.8"/>
            
            {/* Secondary nodes */}
            <circle cx="40" cy="15" r="3" fill="#475569" opacity="0.6"/>
            <circle cx="40" cy="65" r="3" fill="#0891b2" opacity="0.6"/>
            <circle cx="15" cy="40" r="3" fill="#0891b2" opacity="0.6"/>
            <circle cx="65" cy="40" r="3" fill="#475569" opacity="0.6"/>
            
            {/* Dynamic connection lines with gradients */}
            <defs>
              <linearGradient id="connectionGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0891b2" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#475569" stopOpacity="0.6"/>
              </linearGradient>
              <linearGradient id="connectionGrad2" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#475569" stopOpacity="0.8"/>
                <stop offset="100%" stopColor="#0891b2" stopOpacity="0.6"/>
              </linearGradient>
            </defs>
            
            {/* Primary connections to central hub */}
            <path d="M32 32L20 20M48 32L60 20M32 48L20 60M48 48L60 60" 
                  stroke="url(#connectionGrad1)" 
                  strokeWidth="2" 
                  opacity="0.8"/>
            
            {/* Secondary connections */}
            <path d="M40 32L40 15M40 48L40 65M32 40L15 40M48 40L65 40" 
                  stroke="url(#connectionGrad2)" 
                  strokeWidth="1.5" 
                  opacity="0.6"/>
            
            {/* Tertiary network connections */}
            <path d="M24 20L36 15M56 20L44 15M24 60L36 65M56 60L44 65" 
                  stroke="#0891b2" 
                  strokeWidth="1" 
                  opacity="0.4"/>
            
            {/* Animated pulse effect on central node */}
            <circle cx="40" cy="40" r="8" fill="none" stroke="#0891b2" strokeWidth="0.5" opacity="0.3">
              <animate attributeName="r" values="8;12;8" dur="3s" repeatCount="indefinite"/>
              <animate attributeName="opacity" values="0.3;0.1;0.3" dur="3s" repeatCount="indefinite"/>
            </circle>
          </svg>
        </div>

        {/* Enhanced Company Name Typography - No spacing between Hustle and Bench */}
        <div className="flex flex-col">
          <div className="flex items-baseline">
            <span className="text-6xl font-bold italic text-teal-600 tracking-tight transform skew-x-[-8deg] 
                           bg-gradient-to-r from-teal-600 to-teal-500 bg-clip-text text-transparent
                           drop-shadow-sm">
              Hustle
            </span>
            <span className="text-6xl font-bold text-slate-700 tracking-tight
                           drop-shadow-sm">
              Bench
            </span>
          </div>
          
          {/* Subtle accent line */}
          <div className="mt-2 h-1 w-full bg-gradient-to-r from-teal-600 via-slate-400 to-slate-700 rounded-full opacity-60"></div>
        </div>
      </div>

      {/* Clean Tagline with reduced spacing */}
      <div className="text-center">
        <p className="text-xl text-teal-700 font-medium tracking-wide">
          {t.footer.tagline}
        </p>
      </div>
    </div>
  );
}