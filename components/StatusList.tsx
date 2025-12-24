
import React from 'react';
import { PlusIcon } from '@heroicons/react/24/solid';

const StatusList: React.FC = () => {
  return (
    <div className="bg-[#f5f3ff] h-full overflow-y-auto">
      <div className="bg-white p-4 flex items-center gap-4 cursor-pointer mb-3 shadow-sm">
        <div className="relative">
          <img 
            src="https://i.pravatar.cc/150?u=me" 
            className="w-12 h-12 rounded-full opacity-60" 
            alt="My Status"
          />
          <div className="absolute bottom-0 left-0 bg-[#8B5CF6] rounded-full p-0.5 border-2 border-white">
            <PlusIcon className="w-3 h-3 text-white" />
          </div>
        </div>
        <div>
          <h4 className="font-bold text-sm">حالتي</h4>
          <p className="text-xs text-gray-500">انقر لإضافة تحديث للحالة</p>
        </div>
      </div>

      <div className="px-4 py-2 text-[13px] font-bold text-purple-600 uppercase tracking-wider">
        المستجدات الأخيرة
      </div>

      <div className="bg-white">
        <div className="p-4 flex items-center gap-4 cursor-pointer border-b border-gray-100">
          <div className="p-[2px] rounded-full border-2 border-purple-500">
             <img src="https://i.pravatar.cc/150?u=1" className="w-11 h-11 rounded-full" alt="Status" />
          </div>
          <div>
            <h4 className="font-bold text-sm">أحمد علي</h4>
            <p className="text-xs text-gray-500">منذ ١٠ دقائق</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatusList;
