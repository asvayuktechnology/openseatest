"use client"
import React, { useState, ReactNode } from 'react';

type Tab = {
  label: string;
  content?: ReactNode;
};

interface TabsProps {
  tabs: Tab[];
  defaultIndex?: number;
  handdetabChange?: (index: number) => void
}

const   Tabs: React.FC<TabsProps> = ({ tabs, defaultIndex = 0, handdetabChange }) => {
  const [activeIndex, setActiveIndex] = useState(defaultIndex);
  const setActivetab = (index: number) => {
    setActiveIndex(index)
    if (handdetabChange) handdetabChange(index)
  }
  return (
    <div>
      <div className="flex text-white pt-3 xl:overflow-x-hidden overflow-x-scroll overflow-y-hidden">
        <div className='min-w-[850px] min-h-[37px]'>


          {tabs.map((tab, idx) => (
            <button
              key={idx}
              onClick={() => setActivetab(idx)}
              className={`px-4 cursor-pointer py-2 border-b-2 font-medium text-sm transition-colors duration-500 rounded-md mb-2 ${activeIndex === idx
                ? 'border-blue-600 text-white bg-blue-600 '
                : 'border-transparent hover:text-blue-600'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-4">{tabs[activeIndex].content}</div>
    </div>
  );
};

export default Tabs;
