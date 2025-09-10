import React from 'react';
import { Heart, Code } from 'lucide-react';

interface FooterProps {
  darkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ darkMode }) => {
  return (
    <footer className={`py-8 ${
      darkMode ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'
    } border-t`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className={`flex items-center mb-4 md:mb-0 ${
            darkMode ? 'text-gray-300' : 'text-gray-600'
          }`}>
            <span>Made with</span>
            <Heart className="w-4 h-4 mx-1 text-red-500" fill="currentColor"/>
            <span>and</span>
            <Code className="w-4 h-4 mx-1 text-blue-500" />
            <span>by Anushka</span>
          </div>
          
          <div className={`text-sm ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>
            © {new Date().getFullYear()} Anushka. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;