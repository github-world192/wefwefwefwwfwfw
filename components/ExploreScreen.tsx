
import React from 'react';
import { CATEGORIES, TRENDING_DESTINATIONS, FESTIVALS } from '../constants';

interface ExploreScreenProps {
  onStartPlanning: () => void;
}

const ExploreScreen: React.FC<ExploreScreenProps> = ({ onStartPlanning }) => {
  return (
    <div className="px-6 py-4 space-y-8 animate-in fade-in duration-500">
      {/* Search Section */}
      <section>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-primary text-xl">search</span>
          </div>
          <input 
            className="block w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 border-none rounded-full shadow-sm focus:ring-2 focus:ring-primary/50 text-sm font-medium placeholder:text-slate-400 transition-all" 
            placeholder="Search destinations, festivals..." 
            type="text" 
          />
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold tracking-tight">Categories</h2>
        </div>
        <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
          {CATEGORIES.map((cat, idx) => (
            <div 
              key={cat.id} 
              className={`flex h-12 shrink-0 items-center justify-center gap-x-2 rounded-full px-5 shadow-sm transition-all cursor-pointer ${idx === 0 ? 'bg-primary text-white shadow-primary/20 shadow-md' : 'bg-white dark:bg-slate-800'}`}
            >
              <span className={`material-symbols-outlined text-[20px] ${idx !== 0 ? 'text-slate-600 dark:text-slate-300' : ''}`}>
                {cat.icon}
              </span>
              <p className={`text-sm ${idx === 0 ? 'font-bold' : 'font-medium text-slate-700 dark:text-slate-200'}`}>
                {cat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trending Now Carousel */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold tracking-tight">Trending Now</h2>
          <button className="text-primary text-sm font-bold">See all</button>
        </div>
        <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-6 px-6">
          {TRENDING_DESTINATIONS.map((dest) => (
            <div key={dest.id} className="shrink-0 w-[85%] snap-start group cursor-pointer">
              <div className="relative rounded-2xl overflow-hidden aspect-[4/5] bg-slate-200 shadow-xl transition-transform active:scale-95 duration-200">
                <div 
                  className="absolute inset-0 bg-cover bg-center" 
                  style={{ backgroundImage: `url("${dest.imageUrl}")` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-0 left-0 p-6 text-white w-full">
                  <div className="bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full w-fit mb-3">
                    <p className="text-[10px] font-bold uppercase tracking-widest text-white">{dest.tag}</p>
                  </div>
                  <h3 className="text-2xl font-extrabold mb-1">{dest.name}</h3>
                  <p className="text-sm text-white/80 font-medium line-clamp-2">{dest.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Music Festivals Section */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold tracking-tight">Music Festivals</h2>
          <button className="text-primary text-sm font-bold">View Calendar</button>
        </div>
        <div className="space-y-4">
          {FESTIVALS.map((festival) => (
            <div 
              key={festival.id} 
              className="flex gap-4 p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700 hover:border-primary/30 transition-colors"
            >
              <div 
                className="size-20 rounded-xl bg-cover bg-center flex-shrink-0" 
                style={{ backgroundImage: `url("${festival.imageUrl}")` }}
              />
              <div className="flex-1 flex flex-col justify-center">
                <h4 className="font-bold text-base">{festival.name}</h4>
                <p className="text-xs text-slate-500 mb-2">{festival.location} • {festival.date}</p>
                <div className="flex gap-2">
                  <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-[10px] font-bold uppercase tracking-tight">
                    {festival.status}
                  </span>
                </div>
              </div>
              <div className="flex items-center">
                <button className="size-9 rounded-full bg-slate-50 dark:bg-slate-700 flex items-center justify-center text-slate-400 active:text-primary active:bg-primary/10 transition-colors">
                  <span className="material-symbols-outlined text-[20px]">bookmark</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Planning Helper */}
      <section className="bg-primary/5 dark:bg-primary/10 rounded-3xl p-6 border border-primary/10 mb-8">
        <div className="flex items-start gap-4">
          <div className="size-12 rounded-full bg-primary flex items-center justify-center text-white shrink-0 shadow-lg shadow-primary/20">
            <span className="material-symbols-outlined">map</span>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Plan your getaway</h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">Let our AI build the perfect itinerary for your next weekend trip.</p>
            <button 
              onClick={onStartPlanning}
              className="px-6 py-2.5 bg-primary text-white font-bold rounded-full text-sm shadow-lg shadow-primary/20 active:scale-95 transition-transform"
            >
              Start Planning
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ExploreScreen;
