
import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import VideoReels from './components/VideoReels';
import RoleSelection from './components/RoleSelection';

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'roles'>('landing');

  if (view === 'roles') {
    return <RoleSelection onBack={() => setView('landing')} />;
  }

  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      
      <main className="flex-1">
        <Hero onStartExploring={() => setView('roles')} />
        
        {/* Quick Insights Section */}
        <section id="features" className="bg-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="glass-effect rounded-[3rem] p-8 md:p-16 flex flex-col lg:flex-row items-center justify-between border-emerald-100 shadow-2xl shadow-emerald-100/30">
              <div className="mb-12 lg:mb-0 lg:max-w-md">
                <span className="text-emerald-600 font-extrabold tracking-widest text-[10px] uppercase mb-4 block">Real-time Data</span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">Instant Farm Insights at your fingertips.</h2>
                <p className="text-slate-500 font-medium mb-8">GreenBits aggregates satellite data and IoT sensor feeds to give you a 360° view of your farm's health.</p>
                <div className="flex items-center space-x-4">
                   <div className="flex -space-x-3">
                     {[1,2,3,4].map(i => <div key={i} className="w-10 h-10 rounded-full border-4 border-white bg-slate-100 overflow-hidden shadow-sm">
                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i+10}`} alt="user" />
                     </div>)}
                   </div>
                   <p className="text-sm font-bold text-slate-700">Join 15,000+ farmers</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full lg:w-auto">
                <div className="bg-emerald-50/50 p-8 rounded-[2rem] border border-emerald-100/50 hover:bg-emerald-100/50 transition-colors">
                  <p className="text-xs font-bold text-emerald-600 uppercase mb-2">Soil Moisture</p>
                  <p className="text-4xl font-extrabold text-slate-900 mb-1">68%</p>
                  <p className="text-xs text-slate-500 font-medium">+2.4% from yesterday</p>
                </div>
                <div className="bg-blue-50/50 p-8 rounded-[2rem] border border-blue-100/50 hover:bg-blue-100/50 transition-colors">
                  <p className="text-xs font-bold text-blue-600 uppercase mb-2">Precipitation</p>
                  <p className="text-4xl font-extrabold text-slate-900 mb-1">12mm</p>
                  <p className="text-xs text-slate-500 font-medium">Next: Thursday (Light Rain)</p>
                </div>
                <div className="bg-orange-50/50 p-8 rounded-[2rem] border border-orange-100/50 hover:bg-orange-100/50 transition-colors">
                  <p className="text-xs font-bold text-orange-600 uppercase mb-2">Market Volatility</p>
                  <p className="text-4xl font-extrabold text-slate-900 mb-1">Low</p>
                  <p className="text-xs text-slate-500 font-medium">Wheat prices stabilizing</p>
                </div>
                <div className="bg-purple-50/50 p-8 rounded-[2rem] border border-purple-100/50 hover:bg-purple-100/50 transition-colors">
                  <p className="text-xs font-bold text-purple-600 uppercase mb-2">Pest Risk</p>
                  <p className="text-4xl font-extrabold text-slate-900 mb-1">8%</p>
                  <p className="text-xs text-slate-500 font-medium">Safe for harvest</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <VideoReels />

        <section className="py-32 bg-slate-900 text-white overflow-hidden relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <h2 className="text-4xl md:text-6xl font-extrabold mb-8 tracking-tight">Cultivating a <br /><span className="text-emerald-400">Smater Future</span>.</h2>
            <p className="text-slate-400 text-lg mb-12 max-w-2xl mx-auto font-medium">
              Experience the agricultural revolution. Powerful tools for the modern farmer.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button className="bg-emerald-500 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-emerald-400 transition-all shadow-2xl shadow-emerald-500/20">
                Join Now
              </button>
              <button className="border-2 border-white/20 text-white px-12 py-5 rounded-full font-bold text-xl hover:bg-white/10 transition-all">
                Learn More
              </button>
            </div>
          </div>
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
            <div className="w-[800px] h-[800px] bg-emerald-500 rounded-full blur-[200px] absolute -top-96 -left-96"></div>
          </div>
        </section>
      </main>

      <footer className="bg-white border-t border-slate-100 pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center space-x-3 mb-8">
                <div className="bg-emerald-500 p-2 rounded-xl shadow-lg shadow-emerald-200">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>
                </div>
                <span className="text-2xl font-extrabold tracking-tight">GreenBits</span>
              </div>
              <p className="text-sm font-medium text-slate-500 leading-relaxed mb-8">
                The world's most advanced platform for precision farming and digital agricultural insights.
              </p>
              
              <div className="flex space-x-4">
                <a href="#" className="p-3 bg-slate-50 rounded-2xl hover:bg-emerald-50 hover:text-emerald-600 transition-all text-slate-400 border border-slate-100 group">
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </a>
                <a href="#" className="p-3 bg-slate-50 rounded-2xl hover:bg-blue-50 hover:text-blue-600 transition-all text-slate-400 border border-slate-100 group">
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                </a>
                <a href="#" className="p-3 bg-slate-50 rounded-2xl hover:bg-emerald-50 hover:text-emerald-500 transition-all text-slate-400 border border-slate-100 group">
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .01 5.403.007 12.04c0 2.123.554 4.197 1.606 6.044L0 24l6.102-1.601a11.815 11.815 0 005.943 1.603h.005c6.634 0 12.04-5.403 12.043-12.04.001-3.218-1.248-6.242-3.515-8.509z"/></svg>
                </a>
                <a href="#" className="p-3 bg-slate-50 rounded-2xl hover:bg-slate-900 hover:text-white transition-all text-slate-400 border border-slate-100 group">
                   <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                </a>
              </div>
            </div>
            <div>
              <h4 className="text-slate-900 font-extrabold mb-8 uppercase text-xs tracking-widest">Platform</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500">
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Satellite Map</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Yield Predicition</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Inventory Tool</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Export Logs</li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-extrabold mb-8 uppercase text-xs tracking-widest">Resources</h4>
              <ul className="space-y-4 text-sm font-bold text-slate-500">
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Video Academy</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">API Docs</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Case Studies</li>
                <li className="hover:text-emerald-600 cursor-pointer transition-colors">Help Center</li>
              </ul>
            </div>
            <div>
              <h4 className="text-slate-900 font-extrabold mb-8 uppercase text-xs tracking-widest">Newsletter</h4>
              <p className="text-sm font-medium text-slate-500 mb-6">Stay ahead with weekly tech tips for your farm.</p>
              <div className="flex bg-slate-50 p-2 rounded-2xl border border-slate-100">
                <input type="text" placeholder="Email address" className="bg-transparent border-none focus:ring-0 text-sm px-4 w-full" />
                <button className="bg-emerald-500 text-white p-2 rounded-xl">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                </button>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-400">© 2025 GreenBits. Designed for efficiency.</p>
            <div className="flex space-x-8 text-xs font-bold uppercase tracking-widest text-slate-400">
               <a href="#" className="hover:text-emerald-600 transition-colors">Terms</a>
               <a href="#" className="hover:text-emerald-600 transition-colors">Privacy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
