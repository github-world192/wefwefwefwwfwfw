
import React, { useState } from 'react';
import { generateItinerary } from '../services/geminiService';
import { Itinerary } from '../types';

interface PlanningModalProps {
  onClose: () => void;
}

const PlanningModal: React.FC<PlanningModalProps> = ({ onClose }) => {
  const [destination, setDestination] = useState('');
  const [loading, setLoading] = useState(false);
  const [itinerary, setItinerary] = useState<Itinerary | null>(null);
  const [error, setError] = useState('');

  const handleGenerate = async () => {
    if (!destination.trim()) return;
    
    setLoading(true);
    setError('');
    try {
      const result = await generateItinerary(destination);
      setItinerary(result);
    } catch (err) {
      console.error(err);
      setError('Failed to generate itinerary. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      
      {/* Modal Content */}
      <div className="relative bg-white dark:bg-slate-900 w-full max-w-md rounded-t-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom duration-300 max-h-[90vh] overflow-y-auto no-scrollbar">
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight">AI Trip Planner</h2>
            <p className="text-sm text-slate-500">Tell us where you want to go</p>
          </div>
          <button 
            onClick={onClose}
            className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {!itinerary ? (
          <div className="space-y-6">
            <div className="relative">
              <input
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="e.g. Napa Valley, Lake Tahoe..."
                className="w-full px-6 py-4 bg-slate-50 dark:bg-slate-800 border-2 border-transparent focus:border-primary/30 rounded-2xl text-lg font-bold outline-none transition-all placeholder:text-slate-400"
                autoFocus
              />
            </div>

            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

            <button
              onClick={handleGenerate}
              disabled={loading || !destination}
              className={`w-full py-4 rounded-2xl text-white font-bold text-lg shadow-xl shadow-primary/20 transition-all flex items-center justify-center gap-3 ${
                loading ? 'bg-primary/50 cursor-not-allowed' : 'bg-primary active:scale-95'
              }`}
            >
              {loading ? (
                <>
                  <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating...
                </>
              ) : (
                'Create Itinerary'
              )}
            </button>

            <div className="grid grid-cols-2 gap-3 pt-4">
              {['Santa Barbara', 'Palm Springs', 'Joshua Tree', 'Sonoma'].map((s) => (
                <button
                  key={s}
                  onClick={() => setDestination(s)}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-bold rounded-full text-slate-600 dark:text-slate-400 hover:bg-primary/10 hover:text-primary transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="space-y-6 pb-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-primary text-3xl">auto_awesome</span>
              <h3 className="text-xl font-bold">{itinerary.destination} Itinerary</h3>
            </div>
            
            <div className="space-y-8">
              {itinerary.days.map((day) => (
                <div key={day.day} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="size-8 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-sm">
                      {day.day}
                    </div>
                    <span className="font-extrabold uppercase tracking-widest text-xs text-slate-500">Day {day.day}</span>
                  </div>
                  <div className="space-y-6 ml-4 pl-4 border-l-2 border-slate-100 dark:border-slate-800">
                    {day.activities.map((act, i) => (
                      <div key={i} className="relative">
                        <div className="absolute -left-[22px] top-1.5 size-3 rounded-full bg-white dark:bg-slate-900 border-2 border-primary" />
                        <div className="space-y-1">
                          <p className="text-[10px] font-bold text-primary uppercase tracking-widest">{act.time}</p>
                          <h4 className="font-bold text-sm">{act.title}</h4>
                          <p className="text-xs text-slate-500 leading-relaxed">{act.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 sticky bottom-0 pt-6 bg-gradient-to-t from-white dark:from-slate-900 via-white/90 dark:via-slate-900/90 to-transparent">
              <button 
                onClick={() => setItinerary(null)}
                className="flex-1 py-3 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-bold rounded-xl"
              >
                Reset
              </button>
              <button 
                className="flex-[2] py-3 bg-primary text-white font-bold rounded-xl shadow-lg shadow-primary/20"
                onClick={onClose}
              >
                Save Trip
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlanningModal;
