
import React, { useState } from 'react';
import Header from './components/Header';
import Landing from './pages/Landing';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import { SubscriptionTier } from './types';

const App: React.FC = () => {
  const [activePage, setActivePage] = useState<string>('landing');
  const [tier, setTier] = useState<SubscriptionTier>(SubscriptionTier.FREE);

  const renderPage = () => {
    switch (activePage) {
      case 'landing':
        return <Landing onStart={() => setActivePage('dashboard')} />;
      case 'dashboard':
        return <Dashboard />;
      case 'admin':
        return <Admin />;
      default:
        return <Landing onStart={() => setActivePage('dashboard')} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header activePage={activePage} setActivePage={setActivePage} tier={tier} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      
      <footer className="bg-white border-t py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2">
               <span className="text-xl font-bold tracking-tight text-slate-900">CV Optimizer <span className="text-blue-600">Pro</span></span>
               <p className="mt-4 text-slate-500 max-w-sm">
                 The world's leading AI career platform. Building professional resumes, cover letters, and career assets for the modern era.
               </p>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Product</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><button onClick={() => setActivePage('dashboard')} className="hover:text-blue-600">Resume Builder</button></li>
                <li><button className="hover:text-blue-600">Cover Letter</button></li>
                <li><button className="hover:text-blue-600">Pricing</button></li>
                <li><button className="hover:text-blue-600">Templates</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900 mb-4">Support</h4>
              <ul className="space-y-2 text-slate-500 text-sm">
                <li><button className="hover:text-blue-600">Help Center</button></li>
                <li><button className="hover:text-blue-600">Privacy Policy</button></li>
                <li><button className="hover:text-blue-600">Terms of Service</button></li>
                <li><button className="hover:text-blue-600">Contact Us</button></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-slate-400 text-sm">
            © 2025 CV Optimizer Pro. Built with Gemini AI.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
