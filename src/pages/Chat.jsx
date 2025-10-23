import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, Search, Phone, Video, MoreVertical, Paperclip, Smile, Check, CheckCheck } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import toast from 'react-hot-toast';

const Chat = () => {
  const { userProfile } = useAuth();
  const [conversations, setConversations] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const messagesEndRef = useRef(null);
  const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    fetchConversations();
  }, []);

  useEffect(() => {
    if (selectedChat) {
      fetchMessages(selectedChat.id);
    }
  }, [selectedChat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const fetchConversations = async () => {
    try {
      const response = await axios.get(`${API_URL}/api/conversations/${userProfile?.uid}`);
      setConversations(response.data);
    } catch (error) {
      console.error('Error fetching conversations:', error);
      // Mock data for demo
      setConversations([
        {
          id: '1',
          name: 'Mike Johnson',
          role: userProfile?.role === 'member' ? 'trainer' : 'member',
          avatar: 'https://i.pravatar.cc/150?img=12',
          lastMessage: 'Great session today! Keep up the good work.',
          timestamp: new Date().toISOString(),
          unread: 2,
          online: true
        },
        {
          id: '2',
          name: 'Sarah Williams',
          role: userProfile?.role === 'member' ? 'trainer' : 'member',
          avatar: 'https://i.pravatar.cc/150?img=45',
          lastMessage: 'Can we reschedule tomorrow\'s session?',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          unread: 0,
          online: false
        },
        {
          id: '3',
          name: 'David Chen',
          role: userProfile?.role === 'member' ? 'trainer' : 'member',
          avatar: 'https://i.pravatar.cc/150?img=33',
          lastMessage: 'Thanks for the diet plan!',
          timestamp: new Date(Date.now() - 7200000).toISOString(),
          unread: 0,
          online: true
        }
      ]);
    }
  };

  const fetchMessages = async (chatId) => {
    try {
      const response = await axios.get(`${API_URL}/api/messages/${chatId}`);
      setMessages(response.data);
    } catch (error) {
      console.error('Error fetching messages:', error);
      // Mock messages for demo
      setMessages([
        {
          id: '1',
          senderId: chatId === '1' ? 'other' : userProfile?.uid,
          text: 'Hey! How are you doing with your workout plan?',
          timestamp: new Date(Date.now() - 86400000).toISOString(),
          read: true
        },
        {
          id: '2',
          senderId: userProfile?.uid,
          text: 'Going great! I\'ve been following it consistently.',
          timestamp: new Date(Date.now() - 82800000).toISOString(),
          read: true
        },
        {
          id: '3',
          senderId: chatId === '1' ? 'other' : userProfile?.uid,
          text: 'That\'s awesome! Any questions about the exercises?',
          timestamp: new Date(Date.now() - 79200000).toISOString(),
          read: true
        },
        {
          id: '4',
          senderId: userProfile?.uid,
          text: 'Yes, can you show me the proper form for deadlifts?',
          timestamp: new Date(Date.now() - 75600000).toISOString(),
          read: true
        },
        {
          id: '5',
          senderId: chatId === '1' ? 'other' : userProfile?.uid,
          text: 'Absolutely! Let\'s schedule a session for tomorrow.',
          timestamp: new Date(Date.now() - 3600000).toISOString(),
          read: true
        },
        {
          id: '6',
          senderId: chatId === '1' ? 'other' : userProfile?.uid,
          text: 'Great session today! Keep up the good work.',
          timestamp: new Date().toISOString(),
          read: false
        }
      ]);
    }
  };

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const messageData = {
      chatId: selectedChat.id,
      senderId: userProfile?.uid,
      text: newMessage,
      timestamp: new Date().toISOString()
    };

    try {
      await axios.post(`${API_URL}/api/messages`, messageData);
      setMessages([...messages, { ...messageData, id: Date.now().toString(), read: false }]);
      setNewMessage('');
      toast.success('Message sent!');
    } catch (error) {
      console.error('Error sending message:', error);
      // Add message locally for demo
      setMessages([...messages, { ...messageData, id: Date.now().toString(), read: false }]);
      setNewMessage('');
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60000) return 'Just now';
    if (diff < 3600000) return `${Math.floor(diff / 60000)}m ago`;
    if (diff < 86400000) return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="min-h-screen pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card overflow-hidden"
          style={{ height: 'calc(100vh - 160px)' }}
        >
          <div className="grid grid-cols-12 h-full">
            {/* Conversations List */}
            <div className="col-span-12 md:col-span-4 border-r border-white/10 flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-white/10">
                <h2 className="text-2xl font-montserrat font-bold gradient-text mb-4">Messages</h2>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-soft-gray" size={18} />
                  <input
                    type="text"
                    placeholder="Search conversations..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="input-glass w-full pl-10 py-2"
                  />
                </div>
              </div>

              {/* Conversations */}
              <div className="flex-1 overflow-y-auto">
                {filteredConversations.map((conv) => (
                  <motion.div
                    key={conv.id}
                    whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                    onClick={() => setSelectedChat(conv)}
                    className={`p-4 cursor-pointer border-b border-white/5 transition-colors ${
                      selectedChat?.id === conv.id ? 'bg-white/10' : ''
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <img
                          src={conv.avatar}
                          alt={conv.name}
                          className="w-12 h-12 rounded-full object-cover"
                        />
                        {conv.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-space-black" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-semibold truncate">{conv.name}</h3>
                          <span className="text-xs text-soft-gray">{formatTime(conv.timestamp)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-soft-gray truncate">{conv.lastMessage}</p>
                          {conv.unread > 0 && (
                            <span className="ml-2 px-2 py-0.5 bg-neon-violet rounded-full text-xs font-semibold">
                              {conv.unread}
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-neon-violet capitalize">{conv.role}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Chat Area */}
            <div className="col-span-12 md:col-span-8 flex flex-col">
              {selectedChat ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          src={selectedChat.avatar}
                          alt={selectedChat.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        {selectedChat.online && (
                          <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-space-black" />
                        )}
                      </div>
                      <div>
                        <h3 className="font-semibold">{selectedChat.name}</h3>
                        <p className="text-xs text-soft-gray">
                          {selectedChat.online ? 'Active now' : 'Offline'}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Phone size={20} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Video size={20} />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <MoreVertical size={20} />
                      </motion.button>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message) => {
                      const isOwn = message.senderId === userProfile?.uid;
                      return (
                        <motion.div
                          key={message.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={`flex ${isOwn ? 'justify-end' : 'justify-start'}`}
                        >
                          <div className={`max-w-[70%] ${isOwn ? 'order-2' : 'order-1'}`}>
                            <div
                              className={`px-4 py-2 rounded-2xl ${
                                isOwn
                                  ? 'bg-gradient-to-r from-crimson-red to-neon-violet text-white'
                                  : 'glass-card'
                              }`}
                            >
                              <p className="text-sm">{message.text}</p>
                            </div>
                            <div className={`flex items-center gap-1 mt-1 ${isOwn ? 'justify-end' : 'justify-start'}`}>
                              <span className="text-xs text-soft-gray">{formatTime(message.timestamp)}</span>
                              {isOwn && (
                                message.read ? (
                                  <CheckCheck size={14} className="text-neon-violet" />
                                ) : (
                                  <Check size={14} className="text-soft-gray" />
                                )
                              )}
                            </div>
                          </div>
                        </motion.div>
                      );
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-white/10">
                    <form onSubmit={sendMessage} className="flex items-center gap-2">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Paperclip size={20} />
                      </motion.button>
                      <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        className="input-glass flex-1 py-2"
                      />
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 rounded-lg hover:bg-white/10 transition-colors"
                      >
                        <Smile size={20} />
                      </motion.button>
                      <motion.button
                        type="submit"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary px-4 py-2 rounded-lg"
                      >
                        <Send size={20} />
                      </motion.button>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-24 h-24 mx-auto mb-4 rounded-full bg-gradient-to-r from-crimson-red to-neon-violet opacity-20 flex items-center justify-center">
                      <Send size={40} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">Select a conversation</h3>
                    <p className="text-soft-gray">
                      Choose a {userProfile?.role === 'member' ? 'trainer' : 'member'} to start chatting
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Chat;
