import React from 'react';
import { Command, MessageCircle, Settings, Clock, FileText, Volume2, Pause, Play, RotateCcw } from 'lucide-react';

const VoiceCommands: React.FC = () => {
  const commands = [
    { icon: MessageCircle, command: "Hello Natalie", description: "Start a conversation" },
    { icon: Clock, command: "What time is it?", description: "Get current time" },
    { icon: FileText, command: "Read my messages", description: "Read conversation history" },
    { icon: Volume2, command: "Speak louder", description: "Increase voice volume" },
    { icon: Pause, command: "Stop talking", description: "Stop current speech" },
    { icon: Play, command: "Continue", description: "Resume conversation" },
    { icon: RotateCcw, command: "Repeat that", description: "Repeat last response" },
    { icon: Settings, command: "Open settings", description: "Access AI settings" },
    { icon: Command, command: "Help", description: "Show available commands" },
    { icon: MessageCircle, command: "Tell me a joke", description: "Request entertainment" },
    { icon: Clock, command: "Set a reminder", description: "Create voice reminder" },
    { icon: FileText, command: "Export conversation", description: "Save chat history" }
  ];

  return (
    <div className="bg-gray-900 rounded-lg p-6">
      <h3 className="text-xl font-semibold text-white mb-6 flex items-center">
        <Command className="w-6 h-6 mr-2 text-blue-400" />
        Voice Commands
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {commands.map((cmd, index) => (
          <div
            key={index}
            className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors duration-200 border border-gray-700 hover:border-blue-500"
          >
            <div className="flex items-center space-x-3">
              <cmd.icon className="w-5 h-5 text-blue-400 flex-shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">
                  "{cmd.command}"
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  {cmd.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-900/20 rounded-lg border border-blue-500/30">
        <p className="text-sm text-blue-300">
          <strong>Tip:</strong> You can combine commands naturally. Try saying "Hello Natalie, what time is it and tell me a joke!"
        </p>
      </div>
    </div>
  );
};

export default VoiceCommands;