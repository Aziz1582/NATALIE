import React from 'react';
import { Github, Twitter, Mail, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-800 py-12">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <img 
                src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207296827_6bd811f4.webp"
                alt="Natalie AI"
                className="w-10 h-10 rounded-full"
              />
              <h3 className="text-xl font-bold text-white">Natalie AI</h3>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Advanced AI voice companion powered by cutting-edge speech recognition 
              and natural language processing technology.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-blue-400 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Features</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Voice Recognition</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Natural Language</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Real-time Processing</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Multi-language</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-blue-400 transition-colors">Documentation</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">API Reference</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 flex items-center justify-center">
            Made with <Heart className="w-4 h-4 text-red-500 mx-1" /> for the future of AI interaction
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;