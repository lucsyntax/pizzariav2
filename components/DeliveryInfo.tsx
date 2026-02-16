
import React from 'react';

const DeliveryInfo: React.FC = () => {
  return (
    <div className="bg-white rounded-full p-2 pr-6 flex items-center gap-4 shadow-xl animate-in fade-in slide-in-from-top-4 duration-500">
      <div className="flex items-center bg-gray-100 rounded-full p-1 gap-1">
        <div className="bg-red-500 w-10 h-10 rounded-full flex items-center justify-center shadow-lg shadow-red-500/30">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
          </svg>
        </div>
        <div className="w-10 h-10 flex items-center justify-center text-gray-400">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
             <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
      </div>
      
      <div className="flex flex-col">
        <span className="text-black font-bold text-sm leading-tight">Delivery Time: 10-20 min</span>
        <span className="text-gray-500 text-[11px] font-medium">Charge: 3.5$ • Min. Order: 27$</span>
      </div>
    </div>
  );
};

export default DeliveryInfo;
