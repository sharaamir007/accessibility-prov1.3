import React, { useState } from 'react';
import FeatureCard from './FeatureCard';
import SpeechToText from '../speech/SpeechToText';
import TextToSpeech from '../speech/TextToSpeech';
// Remove this line temporarily:
// import ImageAltText from '../vision/ImageAltText';
import OCRTextExtractor from '../vision/OCRTextExtractor';
import ColorContrast from '../vision/ColorContrast';
import AccessibilityControls from '../common/AccessibilityControls';
import { Mic, Volume2, Eye, Scan, Palette, Settings } from 'lucide-react';

const Dashboard = () => {
  const features = [
    {
      id: 'speech-to-text',
      icon: <Mic size={24} />,
      title: 'Speech to Text',
      description: 'Convert spoken words into written text with high accuracy',
      gradient: 'bg-gradient-to-r from-green-400 to-blue-500',
      component: <SpeechToText />
    },
    {
      id: 'text-to-speech',
      icon: <Volume2 size={24} />,
      title: 'Text to Speech',
      description: 'Convert written text into natural sounding speech',
      gradient: 'bg-gradient-to-r from-purple-400 to-pink-500',
      component: <TextToSpeech />
    },
    {
      id: 'image-alt-text',
      icon: <Eye size={24} />,
      title: 'Image Description',
      description: 'Generate alt text descriptions for images automatically',
      gradient: 'bg-gradient-to-r from-blue-400 to-cyan-500',
      // Temporary replacement:
      component: <div className="p-8 text-center">
        <Image className="mx-auto mb-4 text-gray-400" size={48} />
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Image OCR</h3>
        <p className="text-gray-600">Feature coming soon</p>
      </div>
    },
    // ... rest of your features
  ];

  // ... rest of your Dashboard component
};
