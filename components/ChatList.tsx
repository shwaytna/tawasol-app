
import React from 'react';
import { Contact } from '../types';

interface Props {
  onSelectChat: () => void;
}

const ChatList: React.FC<Props> = ({ onSelectChat }) => {
  const contacts: Contact[] = [
    {
      id: 'gemini',
      name: 'Gemini AI Assistant',
      lastMessage: 'أهلاً بك! أنا جاهز للمساعدة في أي وقت.',
      time: '١٠:٤٥ ص',
      avatar: 'https://www.gstatic.com/lamda/images/gemini_sparkle_v002_d47353046551606a546c.svg',
      unreadCount: 1,
      online: true
    },
    {
      id: 'support',
      name: 'الدعم الفني',
      lastMessage: 'شكراً لتواصلك معنا.',
      time: 'أمس',
      avatar: 'https://i.pravatar.cc/150?u=support',
      unreadCount: 0
    }
  ];

  return (
    <div className="bg-white h-full overflow-y-auto">
      {contacts.map((contact) => (
        <div 
          key={contact.id}
          onClick={onSelectChat}
          className="flex items-center p-4 hover:bg-purple-50 cursor-pointer border-b border-gray-100 active:bg-purple-100 transition-colors"
        >
          <div className="relative">
            <img 
              src={contact.avatar} 
              alt={contact.name} 
              className="w-14 h-14 rounded-full object-cover bg-purple-50 border border-purple-100"
            />
            {contact.online && (
              <div className="absolute bottom-0 left-0 w-3 h-3 bg-purple-500 border-2 border-white rounded-full"></div>
            )}
          </div>
          <div className="flex-1 mr-4">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-gray-800">{contact.name}</h3>
              <span className={`text-xs ${contact.unreadCount ? 'text-purple-600 font-bold' : 'text-gray-400'}`}>
                {contact.time}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-500 truncate w-48">{contact.lastMessage}</p>
              {contact.unreadCount ? (
                <span className="bg-[#8B5CF6] text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold">
                  {contact.unreadCount}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ChatList;
