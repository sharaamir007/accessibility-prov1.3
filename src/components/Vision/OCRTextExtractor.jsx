import React, { useState, useRef } from 'react';
import { Upload, FileText, Download, Trash2, Scan } from 'lucide-react';

const OCRTextExtractor = () => {
  const [files, setFiles] = useState([]);
  const [extractedText, setExtractedText] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);

  const handleFileSelect = (event) => {
    const selectedFiles = Array.from(event.target.files);
    setFiles(selectedFiles);
    processFiles(selectedFiles);
  };

  const processFiles = async (filesToProcess) => {
    setIsProcessing(true);
    setExtractedText('');
    
    setTimeout(() => {
      let allText = '';
      filesToProcess.forEach((file, index) => {
        allText += `=== ${file.name} ===\n`;
        allText += `Simulated OCR text extraction from ${file.type.includes('image') ? 'image' : 'document'}.\n`;
        allText += `In production, this would extract actual text using Tesseract.js\n\n`;
      });
      
      setExtractedText(allText);
      setIsProcessing(false);
    }, 2000);
  };

  const clearFiles = () => {
    setFiles([]);
    setExtractedText('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Scan className="mr-3 text-orange-500" size={28} />
        Document & Image OCR
      </h2>

      <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-orange-400 transition-colors">
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileSelect}
          accept="image/*,.pdf,.doc,.docx"
          multiple
          className="hidden"
        />
        
        <div className="space-y-4">
          <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto">
            <Upload className="text-orange-500" size={32} />
          </div>
          
          <div>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Choose Files
            </button>
            <p className="text-gray-600 mt-2">
              Supports: Images, PDF, Word documents
            </p>
          </div>
        </div>
      </div>

      {files.length > 0 && (
        <div className="bg-gray-50 rounded-xl p-4">
          <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-gray-700">Selected Files</h3>
            <button
              onClick={clearFiles}
              className="text-red-500 hover:text-red-700 transition-colors"
            >
              <Trash2 size={20} />
            </button>
          </div>
          <div className="space-y-2">
            {files.map((file, index) => (
              <div key={index} className="flex items-center space-x-3 text-sm text-gray-600">
                <FileText size={16} />
                <span>{file.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {isProcessing && (
        <div className="flex items-center justify-center space-x-2 text-orange-600">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-orange-600"></div>
          <span>Processing files...</span>
        </div>
      )}

      {extractedText && (
        <div className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-semibold text-gray-700">Extracted Text</h3>
            <button
              onClick={() => navigator.clipboard.writeText(extractedText)}
              className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
            >
              <Download size={16} />
              <span>Copy</span>
            </button>
          </div>
          
          <div className="bg-gray-50 rounded-xl p-4 border border-gray-200 max-h-96 overflow-y-auto">
            <pre className="text-gray-800 whitespace-pre-wrap text-sm">{extractedText}</pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default OCRTextExtractor;
