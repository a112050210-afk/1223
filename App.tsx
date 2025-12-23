
import React, { useState } from 'react';
import { 
  EVENT_TITLE, 
  EVENT_SUBTITLE, 
  EVENT_PURPOSE, 
  EVENT_DATES, 
  LOCATION, 
  ZONES 
} from './constants';
import SimplifiedMap from './components/SimplifiedMap';

const App: React.FC = () => {
  const [selectedDateId, setSelectedDateId] = useState(EVENT_DATES[0].id);
  const selectedDate = EVENT_DATES.find(d => d.id === selectedDateId) || EVENT_DATES[0];

  return (
    <div className="min-h-screen pb-20 px-4 md:px-8 max-w-5xl mx-auto selection:bg-stone-200">
      
      {/* Header Section */}
      <header className="py-16 md:py-24 border-b border-stone-300 mb-12 flex flex-col items-center text-center">
        <p className="text-xs uppercase tracking-[0.3em] text-stone-500 mb-4">The City Shimmer Project</p>
        <h1 className="text-4xl md:text-6xl font-bold mb-4 tracking-tighter">
          {EVENT_TITLE}
        </h1>
        <h2 className="text-lg md:text-xl font-light text-stone-600 max-w-2xl italic">
          「{EVENT_SUBTITLE}」
        </h2>
      </header>

      {/* Intro Section */}
      <section className="mb-16 grid md:grid-cols-3 gap-8 items-start">
        <div className="col-span-1">
          <h3 className="text-sm font-bold uppercase tracking-widest border-l-4 border-stone-900 pl-4 py-1">
            活動舉辦目的
          </h3>
        </div>
        <div className="col-span-2">
          <p className="text-lg leading-relaxed text-stone-800 font-light">
            {EVENT_PURPOSE}
          </p>
        </div>
      </section>

      {/* Location Section */}
      <section className="mb-16 grid md:grid-cols-3 gap-8 items-start">
        <div className="col-span-1">
          <h3 className="text-sm font-bold uppercase tracking-widest border-l-4 border-stone-900 pl-4 py-1">
            活動地點
          </h3>
        </div>
        <div className="col-span-2">
          <p className="text-xl font-medium mb-2">{LOCATION.primary}</p>
          <p className="text-stone-500 text-sm mb-4">備選：{LOCATION.secondary}</p>
          <div className="p-4 bg-stone-200/50 rounded-sm border-l-2 border-stone-400">
            <p className="text-sm italic text-stone-600">{LOCATION.note}</p>
          </div>
        </div>
      </section>

      {/* Time Selection & Information Section */}
      <section className="mb-16 py-12 border-t border-b border-stone-300">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
          <h3 className="text-sm font-bold uppercase tracking-widest mb-4 md:mb-0">
            時間資訊與選擇
          </h3>
          <div className="relative">
            <select 
              value={selectedDateId}
              onChange={(e) => setSelectedDateId(e.target.value)}
              className="appearance-none bg-[#f4f1ea] border-2 border-stone-800 px-6 py-2 pr-10 focus:outline-none focus:ring-0 font-bold uppercase tracking-wider text-sm cursor-pointer hover:bg-stone-900 hover:text-white transition-colors duration-200"
            >
              {EVENT_DATES.map(date => (
                <option key={date.id} value={date.id}>
                  {date.date} ({date.weekday})
                </option>
              ))}
            </select>
            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 animate-in fade-in duration-700">
          <div>
            <div className="mb-8">
              <p className="text-xs text-stone-400 uppercase tracking-widest mb-1">Time Range</p>
              <p className="text-2xl font-bold">{selectedDate.timeRange}</p>
            </div>
            <div className="mb-8">
              <p className="text-xs text-stone-400 uppercase tracking-widest mb-1">Featured Artist</p>
              <p className="text-2xl font-bold">{selectedDate.featuredArtist}</p>
            </div>
            <div>
              <p className="text-xs text-stone-400 uppercase tracking-widest mb-4">活動內容簡介</p>
              <div className="space-y-6">
                {ZONES.map((zone, idx) => (
                  <div key={idx} className="group">
                    <h4 className="font-bold flex items-center mb-1 group-hover:translate-x-1 transition-transform duration-200">
                      <span className="mr-2 text-xl">{zone.icon}</span>
                      {zone.title}
                    </h4>
                    <p className="text-sm text-stone-600 leading-relaxed pl-8">
                      {zone.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <div className="flex flex-col">
            <p className="text-xs text-stone-400 uppercase tracking-widest mb-4">簡易展場攤位地圖</p>
            <SimplifiedMap />
          </div>
        </div>
      </section>

      {/* Footer Branding */}
      <footer className="mt-20 py-12 border-t border-stone-200 text-center opacity-40 hover:opacity-100 transition-opacity duration-500">
        <p className="text-sm tracking-[0.5em] mb-4 uppercase">CITY SHIMMER 2026</p>
        <p className="text-[10px] uppercase font-mono tracking-widest text-stone-500">A Silent Collective Celebration / No Noise No Stress</p>
        <div className="mt-8 flex justify-center gap-4">
          <div className="w-2 h-2 rounded-full bg-stone-300"></div>
          <div className="w-2 h-2 rounded-full bg-stone-500"></div>
          <div className="w-2 h-2 rounded-full bg-stone-300"></div>
        </div>
      </footer>

    </div>
  );
};

export default App;
