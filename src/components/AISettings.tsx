import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Volume2, Mic, Settings } from 'lucide-react';

const AISettings: React.FC = () => {
  const [voiceSpeed, setVoiceSpeed] = useState([1.0]);
  const [micSensitivity, setMicSensitivity] = useState([0.8]);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [modelSize, setModelSize] = useState('small');
  const [language, setLanguage] = useState('en');

  return (
    <div className="space-y-6">
      <Card className="bg-gray-900 border-gray-700">
        <CardHeader>
          <CardTitle className="text-white flex items-center">
            <img 
              src="https://d64gsuwffb70l.cloudfront.net/68bcdad34d5d413d89d1b9f4_1757207309953_0312bf72.webp" 
              alt="Settings" 
              className="w-6 h-6 mr-2"
            />
            Voice Settings
          </CardTitle>
          <CardDescription className="text-gray-400">
            Customize voice recognition and speech synthesis
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label className="text-gray-300 flex items-center">
              <Volume2 className="w-4 h-4 mr-2" />
              Voice Speed: {voiceSpeed[0].toFixed(1)}x
            </Label>
            <Slider
              value={voiceSpeed}
              onValueChange={setVoiceSpeed}
              max={2}
              min={0.5}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300 flex items-center">
              <Mic className="w-4 h-4 mr-2" />
              Microphone Sensitivity: {Math.round(micSensitivity[0] * 100)}%
            </Label>
            <Slider
              value={micSensitivity}
              onValueChange={setMicSensitivity}
              max={1}
              min={0.1}
              step={0.1}
              className="w-full"
            />
          </div>

          <div className="flex items-center justify-between">
            <Label className="text-gray-300">Auto-speak AI responses</Label>
            <Switch
              checked={autoSpeak}
              onCheckedChange={setAutoSpeak}
            />
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300">AI Model Size</Label>
            <Select value={modelSize} onValueChange={setModelSize}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="tiny">Tiny (Fastest)</SelectItem>
                <SelectItem value="small">Small (Balanced)</SelectItem>
                <SelectItem value="medium">Medium (Better Quality)</SelectItem>
                <SelectItem value="large">Large (Best Quality)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-gray-300">Language</Label>
            <Select value={language} onValueChange={setLanguage}>
              <SelectTrigger className="bg-gray-800 border-gray-600 text-white">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-gray-800 border-gray-600">
                <SelectItem value="en">English</SelectItem>
                <SelectItem value="es">Spanish</SelectItem>
                <SelectItem value="fr">French</SelectItem>
                <SelectItem value="de">German</SelectItem>
                <SelectItem value="it">Italian</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AISettings;