
import React from 'react';

const SimplifiedMap: React.FC = () => {
  return (
    <div className="w-full max-w-2xl mx-auto bg-[#efebe2] border border-stone-300 rounded-lg p-8 relative aspect-video flex items-center justify-center">
      {/* Visual background element */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#8b5cf6_1px,transparent_1px)] [background-size:20px_20px]"></div>
      
      <div className="grid grid-cols-2 grid-rows-2 gap-4 w-full h-full">
        {/* Zone 1: Books */}
        <div className="bg-stone-100 border-2 border-dashed border-stone-400 rounded-lg flex flex-col items-center justify-center p-4 transform hover:scale-105 transition-transform duration-300">
           <span className="text-3xl mb-2">📖</span>
           <span className="font-bold text-sm">微光書棚</span>
           <span className="text-[10px] text-stone-500 mt-1">獨立書店 / 閱讀區</span>
        </div>
        
        {/* Zone 2: Music */}
        <div className="bg-stone-100 border-2 border-dashed border-stone-400 rounded-lg flex flex-col items-center justify-center p-4 transform hover:scale-105 transition-transform duration-300">
           <span className="text-3xl mb-2">🎧</span>
           <span className="font-bold text-sm">耳機音樂會</span>
           <span className="text-[10px] text-stone-500 mt-1">Silent Disco / 舞台</span>
        </div>

        {/* Zone 3: Scent */}
        <div className="bg-stone-100 border-2 border-dashed border-stone-400 rounded-lg flex flex-col items-center justify-center p-4 transform hover:scale-105 transition-transform duration-300">
           <span className="text-3xl mb-2">🕯️</span>
           <span className="font-bold text-sm">氣味實驗室</span>
           <span className="text-[10px] text-stone-500 mt-1">精油 / 花草茶</span>
        </div>

        {/* Info / Entrance */}
        <div className="flex flex-col items-center justify-center p-4">
           <div className="w-4 h-12 bg-stone-300 rounded-full mb-2"></div>
           <span className="font-bold text-sm text-stone-600 uppercase tracking-widest">Entrance</span>
        </div>
      </div>

      <div className="absolute bottom-2 right-4 text-[10px] text-stone-400 font-mono">
        SIMPLIFIED VENUE MAP V1.0
      </div>
    </div>
  );
};

export default SimplifiedMap;
