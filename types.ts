
export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  status: 'sent' | 'delivered' | 'read';
}

export interface Contact {
  id: string;
  name: string;
  lastMessage: string;
  time: string;
  avatar: string;
  unreadCount?: number;
  online?: boolean;
}

export enum AppScreen {
  CHATS_LIST = 'chats_list',
  CHAT_ROOM = 'chat_room',
  CALLING = 'calling',
  STATUS = 'status'
}
