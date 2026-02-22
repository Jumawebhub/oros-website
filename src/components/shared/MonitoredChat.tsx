
import React, { useState, useEffect, useRef } from 'react';
import { Send, Phone, AlertTriangle, Shield } from 'lucide-react';
import { Button } from '../ui/button';
import { useToast } from '../../hooks/use-toast';
import { aiService } from '../../services/aiService';

interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  senderType: 'customer' | 'provider' | 'admin';
  message: string;
  timestamp: string;
  moderated: boolean;
  flagged?: boolean;
  flagReason?: string;
}

interface MonitoredChatProps {
  orderId: string;
  currentUser: {
    id: string;
    name: string;
    type: 'customer' | 'provider';
  };
  otherParticipant: {
    id: string;
    name: string;
    type: 'customer' | 'provider';
  };
}

const MonitoredChat: React.FC<MonitoredChatProps> = ({ orderId, currentUser, otherParticipant }) => {
  const { toast } = useToast();
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      senderId: 'system',
      senderName: 'Oros Support',
      senderType: 'admin',
      message: `Chat started for Order #${orderId}. This conversation is monitored for quality and safety.`,
      timestamp: new Date().toISOString(),
      moderated: true
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || sending) return;

    setSending(true);
    const messageText = newMessage.trim();
    setNewMessage('');

    try {
      // Moderate message with AI
      const moderation = await aiService.moderateChat(messageText, [currentUser.name, otherParticipant.name]);
      
      if (!moderation.approved) {
        toast({
          title: "Message Blocked",
          description: `Your message was blocked: ${moderation.reason}`,
          variant: "destructive"
        });
        setSending(false);
        return;
      }

      const message: ChatMessage = {
        id: Date.now().toString(),
        senderId: currentUser.id,
        senderName: currentUser.name,
        senderType: currentUser.type,
        message: messageText,
        timestamp: new Date().toISOString(),
        moderated: true
      };

      setMessages(prev => [...prev, message]);

      // Simulate real-time messaging
      setTimeout(() => {
        if (Math.random() > 0.7) { // 30% chance of auto-reply for demo
          const autoReply: ChatMessage = {
            id: (Date.now() + 1).toString(),
            senderId: otherParticipant.id,
            senderName: otherParticipant.name,
            senderType: otherParticipant.type,
            message: currentUser.type === 'customer' 
              ? "Thank you for your message. I'll take care of your items with great attention to detail."
              : "Perfect! I'll be ready for pickup at the specified time.",
            timestamp: new Date().toISOString(),
            moderated: true
          };
          setMessages(prev => [...prev, autoReply]);
        }
      }, 1000 + Math.random() * 2000);

    } catch (error) {
      toast({
        title: "Failed to Send",
        description: "Could not send message. Please try again.",
        variant: "destructive"
      });
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="bg-orange-500 text-white p-4 flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{otherParticipant.name}</h3>
          <p className="text-sm opacity-90">Order #{orderId}</p>
        </div>
        <div className="flex items-center space-x-2">
          <div title="Monitored Chat">
            <Shield className="h-5 w-5" />
          </div>
          <Button variant="ghost" size="sm" className="text-white hover:bg-orange-600">
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Monitoring Notice */}
      <div className="bg-yellow-50 dark:bg-yellow-900/20 border-b border-yellow-200 dark:border-yellow-800 p-2">
        <div className="flex items-center space-x-2 text-sm text-yellow-800 dark:text-yellow-200">
          <AlertTriangle className="h-4 w-4" />
          <span>This conversation is monitored by AI for safety and quality assurance</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.senderId === currentUser.id ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.senderType === 'admin'
                  ? 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200 mx-auto text-center'
                  : message.senderId === currentUser.id
                  ? 'bg-orange-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              {message.senderType !== 'admin' && message.senderId !== currentUser.id && (
                <p className="text-xs opacity-75 mb-1">{message.senderName}</p>
              )}
              <p className="text-sm">{message.message}</p>
              <p className={`text-xs mt-1 ${
                message.senderType === 'admin' || message.senderId === currentUser.id
                  ? 'opacity-75'
                  : 'opacity-60'
              }`}>
                {formatTime(message.timestamp)}
                {message.flagged && (
                  <span className="ml-2 text-red-400">⚠️</span>
                )}
              </p>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-700 p-4">
        <div className="flex space-x-2">
          <textarea
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Type your message..."
            className="flex-1 resize-none border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-orange-500 dark:bg-gray-700 dark:text-white"
            rows={1}
            disabled={sending}
          />
          <Button
            onClick={sendMessage}
            disabled={!newMessage.trim() || sending}
            className="bg-orange-500 hover:bg-orange-600"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
          Messages are automatically moderated. Keep conversations professional and order-related.
        </p>
      </div>
    </div>
  );
};

export default MonitoredChat;
