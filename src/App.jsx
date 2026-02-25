import React, { useState } from 'react';
import tasbehImg from './assets/img.jpg'; 

const App = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col items-center justify-center bg-gray-50 p-6 font-sans">
      
      <div className="relative w-72 sm:w-80 mb-10">
        <img 
          src={tasbehImg} 
          alt="Tasbeh" 
          className="w-full h-auto select-none pointer-events-none" 
        />
        <div className="absolute top-[34%] left-0 right-0 text-center">
          <span className="text-4xl font-mono font-bold text-gray-800 ">
            {count.toString().padStart(4, '0')}
          </span>
        </div>
      </div>

      <div className="w-full max-w-xs space-y-4">
        
        <button
          onClick={() => setCount(count + 1)}
          className="w-full py-5 bg-blue-600 text-white text-2xl font-bold rounded-3xl shadow-lg hover:bg-blue-700 hover:shadow-xl active:scale-90 active:bg-blue-800 transition-all duration-150"
        >
          Qo'shish +
        </button>

        <button
          onClick={() => setCount(0)}
          className="w-full py-3 bg-gray-200 text-gray-600 font-semibold rounded-2xl hover:bg-red-100 hover:text-red-600 active:scale-95 transition-all duration-150"
        >
          Nollash (Reset)
        </button>

      </div>

      <div className="mt-12 text-[10px] font-black tracking-[0.2em] text-gray-400 uppercase">
        <span className="border border-gray-300 px-2 py-1 rounded">Elektron Tasbeh</span>
      </div>
      
    </div>
  );
};

export default App;