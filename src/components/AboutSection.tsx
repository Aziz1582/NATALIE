import React from 'react';
import { Shield, Zap, Brain, Headphones, Globe, Lock } from 'lucide-react';

const AboutSection: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: "Advanced AI Processing",
      description: "Powered by OpenAI's Whisper for accurate speech recognition and natural language understanding"
    },
    {
      icon: Zap,
      title: "Real-time Response",
      description: "Lightning-fast processing with sub-second response times for natural conversations"
    },
    {
      icon: Headphones,
      title: "Natural Voice Synthesis",
      description: "High-quality text-to-speech with customizable voice parameters and emotional expression"
    },
    {
      icon: Globe,
      title: "Multi-language Support",
      description: "Communicate in multiple languages with automatic detection and translation capabilities"
    },
    {
      icon: Shield,
      title: "Privacy Focused",
      description: "Your conversations are processed securely with end-to-end encryption and no data retention"
    },
    {
      icon: Lock,
      title: "Secure Processing",
      description: "All audio processing happens locally when possible, ensuring your privacy and security"
    }
  ];

  return (
    <div className="bg-gray-900 rounded-lg p-8">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-white mb-4">
          About Natalie AI
        </h2>
        <p className="text-gray-300 text-lg max-w-3xl mx-auto">
          Natalie is an advanced AI voice companion that combines cutting-edge speech recognition 
          with natural language processing to create seamless, human-like conversations.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-gray-800 rounded-lg p-6 hover:bg-gray-750 transition-colors">
            <feature.icon className="w-8 h-8 text-blue-400 mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-lg p-6 border border-blue-500/30">
        <h3 className="text-xl font-semibold text-white mb-3">Technical Specifications</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div>
            <p className="text-gray-300"><strong>Speech Recognition:</strong> OpenAI Whisper (Tiny/Small/Medium/Large)</p>
            <p className="text-gray-300"><strong>Voice Synthesis:</strong> Web Speech API with custom parameters</p>
            <p className="text-gray-300"><strong>Processing:</strong> Real-time audio streaming and transcription</p>
          </div>
          <div>
            <p className="text-gray-300"><strong>Supported Formats:</strong> WAV, MP3, WebM audio</p>
            <p className="text-gray-300"><strong>Languages:</strong> 50+ languages supported</p>
            <p className="text-gray-300"><strong>Latency:</strong> Sub-second response times</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;