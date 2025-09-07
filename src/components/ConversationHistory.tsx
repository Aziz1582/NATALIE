import React, { useRef, useEffect } from 'react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Trash2, Volume2, User, Bot } from 'lucide-react';
import { useAppContext } from '@/contexts/AppContext';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';

const ConversationHistory: React.FC = () => {
  const { messages, clearHistory } = useAppContext();
  const { speak } = useSpeechSynthesis();
  const scrollAreaRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollAreaRef.current) {
      const scrollElement = scrollAreaRef.current.querySelector('[data-radix-scroll-area-viewport]');
      if (scrollElement) {
        scrollElement.scrollTop = scrollElement.scrollHeight;
      }
    }
  }, [messages]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  const handleReplay = (text: string) => {
    speak(text);
  };

  if (messages.length === 0) {
    return (
      <div className="bg-gray-900 rounded-lg p-6 max-h-96">
        <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
          <img 
            src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207317647_569747da.webp" 
            alt="Chat" 
            className="w-6 h-6 mr-2"
          />
          Conversation History
        </h3>
        <div className="flex flex-col items-center justify-center h-32 text-gray-400">
          <p className="text-lg mb-2">No conversation yet</p>
          <p className="text-sm">Start talking with Natalie to see your conversation here</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg p-6 max-h-96 flex flex-col">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold text-white flex items-center">
          <img 
            src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207317647_569747da.webp" 
            alt="Chat" 
            className="w-6 h-6 mr-2"
          />
          Conversation History
        </h3>
        <Button
          onClick={clearHistory}
          variant="outline"
          size="sm"
          className="bg-gray-800 border-gray-600 hover:bg-gray-700"
        >
          <Trash2 size={16} className="mr-1" />
          Clear
        </Button>
      </div>

      <ScrollArea className="flex-1" ref={scrollAreaRef}>
        <div className="space-y-4 pr-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                  message.isUser
                    ? 'bg-gradient-to-r from-purple-500 to-blue-500 text-white'
                    : 'bg-gray-700 text-gray-100'
                }`}
              >
                <div className="flex items-center space-x-2 mb-1">
                  {message.isUser ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                  <span className="text-xs opacity-75">
                    {formatTime(message.timestamp)}
                  </span>
                  {!message.isUser && (
                    <Button
                      onClick={() => handleReplay(message.text)}
                      variant="ghost"
                      size="sm"
                      className="h-6 w-6 p-0 hover:bg-gray-600 ml-auto"
                    >
                      <Volume2 size={12} />
                    </Button>
                  )}
                </div>
                <p className="text-sm">{message.text}</p>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default ConversationHistory;