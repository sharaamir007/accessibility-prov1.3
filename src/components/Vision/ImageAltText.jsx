import React, { useState, useRef } from 'react';
import { Upload, Image, Download, Trash2, Sparkles, Text, AlertCircle, Check, X } from 'lucide-react';

const ImageAltText = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
      setError('');
      setFileName(file.name);
      
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const extractTextFallback = () => {
    if (!selectedImage) return;
    
    setIsProcessing(true);
    setExtractedText('');
    setError('');
    
    setTimeout(() => {
      const sampleTexts = [
        "OCR Simulation: This demonstrates text extraction from images. In production, Tesseract.js would extract actual text content.",
        "Image Text Extraction Demo: Uploaded image processed successfully. Real OCR would show the actual text from your image.",
        "Demo Mode: This shows how OCR technology converts image text to editable content for accessibility purposes."
      ];
      
      const randomText = sampleTexts[Math.floor(Math.random() * sampleTexts.length)];
      setExtractedText(randomText);
      setIsProcessing(false);
    }, 1500);
  };

  const clearImage = () => {
    setSelectedImage(null);
    setExtractedText('');
    setError('');
    setFileName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const copyText = () => {
    navigator.clipboard.writeText(extractedText);
    alert('Text copied to clipboard!');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Image className="mr-3 text-cyan-500" size={28} />
        Image Text Extractor
      </h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="border-2 border-dashed border-gray-300 rounded-2xl p-6 text-center hover:border-cyan-400 transition-colors min-h-[300px] flex items-center justify-center">
            {selectedImage ? (
              <div className="space-y-4 w-full">
                <img 
                  src={selectedImage} 
                  alt="Uploaded for text extraction" 
                  className="max-h-64 max-w-full rounded-lg mx-auto shadow-lg object-contain"
                />
                <button
                  onClick={clearImage}
                  className="text-red-500 hover:text-red-700 transition-colors flex items-center justify-center space-x-2 mx-auto"
                >
                  <Trash2 size={16} />
                  <span>Remove Image</span>
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 bg-cyan-100 rounded-full flex items-center justify-center mx-auto">
                  <Upload className="text-cyan-500" size={32} />
                </div>
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                    id="image-upload"
                  />
                  <label 
                    htmlFor="image-upload"
                    className="bg-cyan-500 hover:bg-cyan-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors cursor-pointer inline-block"
                  >
                    Choose Image File
                  </label>
                  <p className="text-gray-600 mt-2 text-sm">
                    PNG, JPG, JPEG, GIF, WEBP, BMP
                  </p>
                </div>
              </div>
            )}
          </div>

          <button
            onClick={extractTextFallback}
            disabled={!selectedImage || isProcessing}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 disabled:opacity-50 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 flex items-center justify-center space-x-3"
          >
            <Sparkles size={20} />
            <span>Extract Text from Image</span>
          </button>

          {isProcessing && (
            <div className="flex items-center justify-center space-x-2 text-blue-600">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span>Processing image...</span>
            </div>
          )}
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm h-full">
            <h3 className="font-semibold text-gray-700 mb-4 flex items-center">
              <Text className="mr-2 text-cyan-500" size={18} />
              Extracted Text
            </h3>
            
            {extractedText ? (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 min-h-[200px] max-h-80 overflow-y-auto">
                  <pre className="text-gray-800 leading-relaxed whitespace-pre-wrap font-sans text-sm">
                    {extractedText}
                  </pre>
                </div>
                
                <button
                  onClick={copyText}
                  className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center space-x-2"
                >
                  <Download size={16} />
                  <span>Copy Text</span>
                </button>
              </div>
            ) : (
              <div className="text-center text-gray-500 py-12">
                <Text size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Upload an image and extract text to see the result here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageAltText;
