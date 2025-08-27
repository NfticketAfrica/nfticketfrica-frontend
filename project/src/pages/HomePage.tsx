import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Ticket, Shield, RotateCw, QrCode, ArrowRight } from 'lucide-react';
import { useWallet } from '../context/WalletContext';
import { mockEvents } from '../data/mockData';
import EventCard from '../components/events/EventCard';

const HomePage: React.FC = () => {
  const { isConnected, setShowConnectModal } = useWallet();
  const featuredEvents = mockEvents.slice(0, 3);

  const featureItems = [
    {
      icon: <Shield className="text-primary" size={24} />,
      title: 'Tamper-Proof',
      description: 'Blockchain-secured tickets that cannot be duplicated or forged.',
    },
    {
      icon: <RotateCw className="text-emerald" size={24} />,
      title: 'Resellable',
      description: 'Safely resell tickets on our marketplace with royalties to artists.',
    },
    {
      icon: <QrCode className="text-gold" size={24} />,
      title: 'QR Verified',
      description: 'Quick verification at venues with secure QR technology.',
    },
    {
      icon: <Ticket className="text-indigo" size={24} />,
      title: 'Royalties Enabled',
      description: 'Artists earn on every resale with built-in royalty mechanisms.',
    },
  ];

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 }
    }
  };

  const staggerChildren = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-[80vh] flex items-center">
        <div className="pattern-overlay" style={{ backgroundImage: "url('https://images.pexels.com/photos/1671643/pexels-photo-1671643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}></div>
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={staggerChildren}
          className="container relative z-10"
        >
          <motion.h1 
            variants={fadeInUp}
            className="font-sora font-bold text-4xl md:text-5xl lg:text-6xl max-w-3xl mb-6"
          >
            Tamper-Proof Tickets for African Events
          </motion.h1>
          
          <motion.p 
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 max-w-2xl mb-8"
          >
            Secure, verifiable, and resellable tickets on-chain
          </motion.p>
          
          <motion.div 
            variants={fadeInUp}
            className="flex flex-wrap gap-4"
          >
            <Link to="/events" className="btn btn-primary">
              Browse Events
              <ArrowRight size={18} />
            </Link>
            
            <Link to="/dashboard" className="btn btn-secondary">
              Create Event
              <ArrowRight size={18} />
            </Link>
            
            {!isConnected && (
              <button 
                onClick={() => setShowConnectModal(true)}
                className="btn btn-outline"
              >
                Connect Wallet
                <Ticket size={18} />
              </button>
            )}
          </motion.div>
        </motion.div>
      </section>

      {/* How It Works Section */}
      <section className="section bg-gray-50 dark:bg-jet-lighter">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4">How It Works</h2>
            <p className="subtitle max-w-2xl mx-auto">
              NFTicket Africa makes event ticketing seamless, secure, and transparent
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="card text-center hover:border-primary/30"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Ticket className="text-primary" size={32} />
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Connect Wallet</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Start by connecting your wallet to explore or create events
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="card text-center hover:border-emerald/30"
            >
              <div className="w-16 h-16 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <Ticket className="text-emerald" size={32} />
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Buy or Create Tickets</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Purchase tickets or create your own events with ease
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="card text-center hover:border-gold/30"
            >
              <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="text-gold" size={32} />
              </div>
              <h3 className="font-sora font-bold text-xl mb-3">Get Verified at Events</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Show your NFT ticket at the venue for access
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4">Why NFTickets?</h2>
            <p className="subtitle max-w-2xl mx-auto">
              Discover the advantages of blockchain-based event ticketing
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featureItems.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card hover:shadow-xl hover:border-gray-300 dark:hover:border-gray-700"
              >
                <div className="mb-4">{feature.icon}</div>
                <h3 className="font-sora font-bold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="section bg-gray-50 dark:bg-jet-lighter">
        <div className="container">
          <div className="flex justify-between items-center mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h2 className="font-sora font-bold text-3xl md:text-4xl">Featured Events</h2>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                Discover the hottest events across Africa
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Link to="/events" className="btn btn-outline">
                View All Events
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event, index) => (
              <motion.div
                key={event.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <EventCard event={event} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section relative overflow-hidden">
        <div className="pattern-overlay" style={{ backgroundImage: "url('https://images.pexels.com/photos/1671643/pexels-photo-1671643.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')" }}></div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="container relative z-10 text-center"
        >
          <h2 className="font-sora font-bold text-3xl md:text-4xl mb-4">
            Ready to Experience the Future of Event Ticketing?
          </h2>
          <p className="subtitle max-w-2xl mx-auto">
            Join thousands of event creators and attendees revolutionizing the African event industry
          </p>
          <div className="flex flex-wrap gap-4 justify-center mt-8">
            <Link to="/events" className="btn btn-primary">
              Browse Events
              <ArrowRight size={18} />
            </Link>
            
            <Link to="/dashboard" className="btn btn-secondary">
              Create Event
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
};

export default HomePage;