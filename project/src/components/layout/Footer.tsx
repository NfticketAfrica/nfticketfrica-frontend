import React from 'react';
import { Link } from 'react-router-dom';
import { Twitter, Facebook, Instagram, Github as GitHub, Send } from 'lucide-react';
import Logo from '../ui/Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 dark:bg-jet-light border-t border-gray-200 dark:border-gray-800 mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Logo size="medium" />
              <span className="text-xl font-sora font-bold">NFTicket Africa</span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Secure, verifiable, and resellable blockchain tickets for African events.
            </p>
            <div className="flex space-x-4">
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary">
                <Twitter size={20} />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary">
                <Facebook size={20} />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary">
                <Instagram size={20} />
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-primary">
                <GitHub size={20} />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-600 dark:text-gray-400 hover:text-primary">Home</Link></li>
              <li><Link to="/events" className="text-gray-600 dark:text-gray-400 hover:text-primary">Events</Link></li>
              <li><Link to="/my-tickets" className="text-gray-600 dark:text-gray-400 hover:text-primary">My Tickets</Link></li>
              <li><Link to="/dashboard" className="text-gray-600 dark:text-gray-400 hover:text-primary">Create Event</Link></li>
              <li><Link to="/verify" className="text-gray-600 dark:text-gray-400 hover:text-primary">Verify Tickets</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Learn More</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">About Us</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">How It Works</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">FAQ</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Privacy Policy</a></li>
              <li><a href="#" className="text-gray-600 dark:text-gray-400 hover:text-primary">Terms of Service</a></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-4">Subscribe</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              Stay updated with the latest events and features.
            </p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Your email" 
                className="flex-grow px-4 py-2 rounded-l-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-jet-lighter focus:outline-none"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-r-lg hover:bg-primary/90">
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-200 dark:border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            &copy; {new Date().getFullYear()} NFTicket Africa. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;