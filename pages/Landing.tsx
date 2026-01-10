
import React from 'react';
import { LucideCheck, LucideZap, LucideBot, LucideFileText, LucideLayoutTemplate } from 'lucide-react';

interface LandingProps {
  onStart: () => void;
}

const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden pt-20 pb-20 lg:pt-32 lg:pb-32 bg-indigo-50/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-indigo-100/50 border border-indigo-200 px-4 py-1.5 rounded-full text-indigo-700 text-xs font-black uppercase tracking-widest mb-8">
            <LucideZap className="w-3.5 h-3.5 fill-indigo-700" />
            Now with 4-Page Academic CV Layouts
          </div>
          <h1 className="text-5xl lg:text-8xl font-black text-slate-900 tracking-tighter mb-6 leading-none">
            Scale your career with <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-emerald-500">AI Intelligence.</span>
          </h1>
          <p className="max-w-2xl mx-auto text-xl text-slate-600 mb-10 font-medium">
            Professional ATS-compliant resumes and extensive CVs (up to 4 pages). 
            Engineered to bypass bot filters and win executive roles.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={onStart}
              className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200"
            >
              Start Your Optimization
            </button>
            <button className="px-10 py-5 bg-white text-slate-700 border border-slate-200 rounded-2xl font-black text-lg hover:bg-slate-50 transition-all">
              Browse Templates
            </button>
          </div>
        </div>
        {/* Abstract background elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-10 left-10 w-64 h-64 bg-indigo-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-emerald-400 rounded-full blur-3xl"></div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white border-y border-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">The Modern Job Seeker's Toolkit</h2>
            <p className="text-slate-500 mt-4 text-lg font-medium">Built with Gemini AI for unmatched textual precision.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-10">
            <FeatureCard 
              icon={<LucideBot className="w-10 h-10 text-indigo-600" />}
              title="Gemini Optimization"
              description="Deep contextual analysis ensure your summary and achievements are rewritten for maximum ATS score."
            />
             <FeatureCard 
              icon={<LucideLayoutTemplate className="w-10 h-10 text-emerald-600" />}
              title="Page Flexibility"
              description="Generate concise 1-page resumes or comprehensive 4-page academic CVs with a single click."
            />
             <FeatureCard 
              icon={<LucideFileText className="w-10 h-10 text-indigo-500" />}
              title="Cover Letter Engine"
              description="Pro Tier feature that writes tailored, JD-aligned cover letters that mirror your professional brand."
            />
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight">Transparent Access</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <PricingCard 
              title="Free Plan"
              price="$0"
              features={['5 Basic Optimizations', 'Resume Templates (1-2p)', 'PDF Export', 'ATS Basics']}
              buttonText="Get Started"
              onButtonClick={onStart}
            />
            <PricingCard 
              title="Pro Plan"
              price="$9"
              period=".99/mo"
              highlighted
              features={[
                'Unlimited High-Speed AI', 
                'Full CV Support (3-4p)', 
                'Tailored Cover Letters', 
                'Advanced ATS Intelligence',
                'One-Page Magic Optimizer',
                'Priority Support'
              ]}
              buttonText="Unlock Pro Now"
              onButtonClick={onStart}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) => (
  <div className="bg-white p-10 rounded-3xl border border-indigo-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
    <div className="mb-6 bg-indigo-50 w-fit p-4 rounded-2xl">{icon}</div>
    <h3 className="text-2xl font-bold mb-3 text-slate-900">{title}</h3>
    <p className="text-slate-500 leading-relaxed font-medium">{description}</p>
  </div>
);

const PricingCard = ({ title, price, period = "", features, highlighted = false, buttonText, onButtonClick }: any) => (
  <div className={`p-10 rounded-[2.5rem] border ${highlighted ? 'border-indigo-600 bg-white ring-8 ring-indigo-50' : 'border-slate-200 bg-white'}`}>
    <h3 className={`text-xl font-black mb-4 uppercase tracking-widest ${highlighted ? 'text-indigo-600' : 'text-slate-400'}`}>{title}</h3>
    <div className="mb-8">
      <span className="text-6xl font-black tracking-tighter text-slate-900">{price}</span>
      <span className="text-slate-400 font-bold ml-1">{period}</span>
    </div>
    <ul className="space-y-4 mb-10">
      {features.map((f: string, i: number) => (
        <li key={i} className="flex items-center gap-4 text-slate-600 font-bold">
          <LucideCheck className={`w-5 h-5 shrink-0 ${highlighted ? 'text-emerald-500' : 'text-slate-400'}`} />
          {f}
        </li>
      ))}
    </ul>
    <button 
      onClick={onButtonClick}
      className={`w-full py-5 rounded-2xl font-black text-lg transition-all ${highlighted ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-2xl shadow-indigo-100' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}>
      {buttonText}
    </button>
  </div>
);

export default Landing;
