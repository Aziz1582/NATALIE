import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Mic, MicOff, Square } from 'lucide-react';
import { useVoiceRecognition } from '@/hooks/useVoiceRecognition';
import { useSpeechSynthesis } from '@/hooks/useSpeechSynthesis';
import { useAppContext } from '@/contexts/AppContext';
import VoiceWaveform from './VoiceWaveform';

const VoiceRecorder: React.FC = () => {
  const { 
    isListening, 
    transcript, 
    startListening, 
    stopListening, 
    isSupported: voiceSupported,
    error 
  } = useVoiceRecognition();
  
  const { speak, isSpeaking, stop: stopSpeaking } = useSpeechSynthesis();
  const { sendMessage, messages, isProcessing } = useAppContext();

  // Auto-send message when transcript is received
  useEffect(() => {
    if (transcript && !isListening) {
      sendMessage(transcript);
    }
  }, [transcript, isListening, sendMessage]);

  // Auto-speak AI responses
  useEffect(() => {
    const lastMessage = messages[messages.length - 1];
    if (lastMessage && !lastMessage.isUser && !isProcessing) {
      speak(lastMessage.text);
    }
  }, [messages, isProcessing, speak]);

  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  if (!voiceSupported) {
    return (
      <div className="text-center p-4 text-red-400">
        Voice recognition not supported in this browser
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center space-y-6">
      <VoiceWaveform isActive={isListening || isSpeaking} className="mb-4" />
      
      <div className="flex items-center space-x-4">
        <Button
          onClick={handleVoiceToggle}
          disabled={isProcessing}
          size="lg"
          className={`rounded-full w-16 h-16 ${
            isListening 
              ? 'bg-red-500 hover:bg-red-600 animate-pulse' 
              : 'bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600'
          }`}
        >
          {isListening ? <Square size={24} /> : <Mic size={24} />}
        </Button>
        
        {isSpeaking && (
          <Button
            onClick={stopSpeaking}
            variant="outline"
            size="sm"
            className="rounded-full bg-gray-800 border-gray-600 hover:bg-gray-700"
          >
            <MicOff size={16} />
          </Button>
        )}
      </div>

      <div className="text-center space-y-2">
        {isListening && (
          <p className="text-blue-400 animate-pulse">🎤 Listening...</p>
        )}
        {isProcessing && (
          <p className="text-purple-400 animate-pulse">🤖 Thinking...</p>
        )}
        {isSpeaking && (
          <p className="text-green-400 animate-pulse">🔊 Speaking...</p>
        )}
        {error && (
          <p className="text-red-400 text-sm">{error}</p>
        )}
        
        <p className="text-gray-400 text-sm">
          {isListening ? 'Listening... Click to stop' : 'Click to start talking with Natalie'}
        </p>
      </div>

      {transcript && (
        <div className="bg-gray-800/50 p-3 rounded-lg max-w-md text-center border border-gray-700">
          <p className="text-sm text-gray-300 mb-1">You said:</p>
          <p className="text-white text-sm">{transcript}</p>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;