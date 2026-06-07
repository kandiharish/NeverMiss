import React from 'react';
import Hero from '../components/Explore/Hero';
import VideoShowcase from '../components/Explore/VideoShowcase';
import FeatureShowcase from '../components/Explore/FeatureShowcase';
import FloatingBackground from '../components/Explore/FloatingBackground';
import { Link } from 'react-router-dom';

const Explore = () => {
  return (
    <div className="min-h-screen bg-white relative">
      <FloatingBackground />
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 glass px-6 py-4 flex justify-between items-center max-w-7xl mx-auto left-1/2 -translate-x-1/2 mt-4 rounded-3xl">
        <div className="flex items-center gap-0">
          <img src="/logo.jpeg" alt="NeverMiss Logo" className="w-12 h-12 rounded-xl object-cover shadow-sm" />
          <img src="/sideName.png" alt="NeverMiss" className="h-8 ml-2 object-contain" />
        </div>
        <div className="flex items-center gap-6">
          <Link to="/login" className="text-slate-600 hover:text-blue-600 font-bold transition-colors">Login</Link>
          <Link to="/login" className="bg-blue-600 text-white px-6 py-3 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 active:scale-95">
            Get Started
          </Link>
        </div>
      </nav>

      <main className="pt-32 pb-20">
        <Hero />
        <VideoShowcase />
        <FeatureShowcase />
        
        {/* Call to action footer */}
        <section className="mt-32 px-6">
          <div className="max-w-5xl mx-auto glass p-12 text-center bg-blue-50">
            <h2 className="text-3xl font-bold mb-4">Start Your Health Journey Today</h2>
            <p className="text-slate-600 mb-8 max-w-xl mx-auto text-lg">
              Join hundreds of others who are already taking control of their health with NeverMiss. It's free, forever.
            </p>
            <Link to="/login" className="inline-block bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200">
              Register Now
            </Link>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-blue-50 px-6 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-0">
            <img src="/logo.jpeg" alt="NeverMiss Logo" className="w-10 h-10 rounded-lg grayscale opacity-50" />
            <img src="/sideName.png" alt="NeverMiss" className="h-6 ml-2 grayscale opacity-50" />
          </div>
          <p className="text-slate-400 text-sm">© 2024 NeverMiss Health. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Privacy</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Terms</a>
            <a href="#" className="text-slate-400 hover:text-slate-600 transition-colors">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Explore;
