import React from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import VoiceRecorder from './VoiceRecorder';
import ConversationHistory from './ConversationHistory';
import AISettings from './AISettings';
import VoiceCommands from './VoiceCommands';
import AboutSection from './AboutSection';
import Footer from './Footer';
import { AppProvider } from '@/contexts/AppContext';

const AppLayout: React.FC = () => {
  return (
    <AppProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-blue-900">
        {/* Hero Section */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207317647_4b8a1b5b.webp"
              alt="AI Background"
              className="w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-purple-900/50 to-blue-900/50"></div>
          </div>
          
          <div className="relative z-10 px-4 py-16 sm:px-6 lg:px-8">
            <div className="text-center">
              <div className="flex justify-center mb-6">
                <img
                  src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207317647_b8f4e1c7.webp"
                  alt="Natalie AI Avatar"
                  className="w-24 h-24 rounded-full border-4 border-blue-400 shadow-lg"
                />
              </div>
              
              <h1 className="text-4xl sm:text-6xl font-bold text-white mb-4">
                Meet <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Natalie</span>
              </h1>
              
              <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
                Your intelligent AI companion powered by advanced voice recognition and natural language processing. 
                Have natural conversations and get instant responses.
              </p>
              
              <div className="flex flex-wrap justify-center gap-4 text-sm text-blue-300 mb-8">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Real-time Voice Recognition</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>AI-Powered Responses</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span>Natural Speech Synthesis</span>
                </div>
              </div>
            </div>
            
            <div className="max-w-2xl mx-auto">
              <VoiceRecorder />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-12">
          <Tabs defaultValue="conversation" className="w-full">
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="conversation">Chat</TabsTrigger>
              <TabsTrigger value="commands">Commands</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
              <TabsTrigger value="about">About</TabsTrigger>
            </TabsList>
            
            <TabsContent value="conversation" className="space-y-6">
              <ConversationHistory />
            </TabsContent>
            
            <TabsContent value="commands" className="space-y-6">
              <VoiceCommands />
            </TabsContent>
            
            <TabsContent value="settings" className="space-y-6">
              <AISettings />
            </TabsContent>
            
            <TabsContent value="about" className="space-y-6">
              <AboutSection />
            </TabsContent>
          </Tabs>
        </div>
        
        <Footer />
      </div>
    </AppProvider>
  );
};

export default AppLayout;