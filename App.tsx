
import React, { useState } from 'react';
import ChatList from './components/ChatList';
import ChatInterface from './components/ChatInterface';
import VoiceCallInterface from './components/VoiceCallInterface';
import StatusList from './components/StatusList';
import { AppScreen } from './types';
import { ChatBubbleLeftRightIcon, EllipsisVerticalIcon, CameraIcon } from '@heroicons/react/24/outline';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>(AppScreen.CHATS_LIST);
  const [activeTab, setActiveTab] = useState<'chats' | 'status' | 'calls'>('chats');

  const renderScreen = () => {
    switch (screen) {
      case AppScreen.CHATS_LIST:
        return <ChatList onSelectChat={() => setScreen(AppScreen.CHAT_ROOM)} />;
      case AppScreen.CHAT_ROOM:
        return <ChatInterface 
                  onBack={() => setScreen(AppScreen.CHATS_LIST)} 
                  onCall={() => setScreen(AppScreen.CALLING)} 
                />;
      case AppScreen.CALLING:
        return <VoiceCallInterface onEnd={() => setScreen(AppScreen.CHAT_ROOM)} />;
      case AppScreen.STATUS:
        return <StatusList />;
      default:
        return <ChatList onSelectChat={() => setScreen(AppScreen.CHAT_ROOM)} />;
    }
  };

  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-2xl relative overflow-hidden">
      {/* Purple Header Style */}
      {screen === AppScreen.CHATS_LIST && (
        <div className="bg-[#5B21B6] text-white pt-4 pb-2 px-4 shadow-md">
          <div className="flex justify-between items-center mb-4">
            <h1 className="text-xl font-bold">تواصل بلس</h1>
            <div className="flex gap-4">
              <CameraIcon className="w-6 h-6" />
              <EllipsisVerticalIcon className="w-6 h-6" />
            </div>
          </div>
          <div className="flex justify-around font-semibold text-sm border-b border-transparent">
            <button 
              onClick={() => setActiveTab('chats')}
              className={`pb-2 px-4 flex-1 transition-all ${activeTab === 'chats' ? 'border-b-4 border-white' : 'opacity-70'}`}
            >
              الدردشات
            </button>
            <button 
              onClick={() => setActiveTab('status')}
              className={`pb-2 px-4 flex-1 transition-all ${activeTab === 'status' ? 'border-b-4 border-white' : 'opacity-70'}`}
            >
              المستجدات
            </button>
            <button 
              onClick={() => setActiveTab('calls')}
              className={`pb-2 px-4 flex-1 transition-all ${activeTab === 'calls' ? 'border-b-4 border-white' : 'opacity-70'}`}
            >
              المكالمات
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-hidden relative">
        {activeTab === 'chats' || screen !== AppScreen.CHATS_LIST ? renderScreen() : (
          activeTab === 'status' ? <StatusList /> : <div className="p-4 text-center text-gray-500">سجل المكالمات فارغ</div>
        )}
      </main>

      {/* Floating Action Button (FAB) - Purple */}
      {screen === AppScreen.CHATS_LIST && activeTab === 'chats' && (
        <button className="absolute bottom-6 left-6 bg-[#8B5CF6] text-white p-4 rounded-full shadow-lg active:scale-95 transition-transform">
          <ChatBubbleLeftRightIcon className="w-6 h-6" />
        </button>
      )}
    </div>
  );
};

export default App;
