import { Button } from "@/components/ui/button";
import { Check, Copy, FileText, Loader, X } from "lucide-react";
import React, { useState } from "react";

interface TextOutputProps {
  extractedText: string;
  isProcessing: boolean;
  progress: number;
  error: string | null;
}

export const TextOutput: React.FC<TextOutputProps> = ({ extractedText, isProcessing, progress, error }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    if (extractedText) {
      await navigator.clipboard.writeText(extractedText);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    }
  };

  return (
    <div className="h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        {extractedText && !isProcessing && (
          <Button onClick={handleCopy} variant="outline" size="sm">
            {isCopied ? (
              <>
                <Check className="w-4 h-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy
              </>
            )}
          </Button>
        )}
      </div>

      <div className="flex-1 border border-gray-200 rounded-lg bg-card overflow-hidden">
        {isProcessing ? (
          <div className="h-full flex flex-col items-center justify-center p-8">
            <Loader className="w-8 h-8 text-orange-500 animate-spin mb-4" />
            <p className="text-gray-600 mb-2">Processing image...</p>
            <div className="w-full max-w-xs bg-gray-200 rounded-full h-2">
              <div
                className="bg-orange-500 h-2 rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="text-sm text-gray-500 mt-2">{Math.round(progress)}%</p>
          </div>
        ) : error ? (
          <div className="h-full flex items-center justify-center p-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <X className="w-6 h-6 text-red-500" />
              </div>
              <p className="text-red-600 font-medium mb-2">Processing Error</p>
              <p className="text-sm text-gray-500">{error}</p>
            </div>
          </div>
        ) : extractedText ? (
          <textarea
            value={extractedText}
            readOnly
            className="w-full h-full p-4 border-none outline-hidden resize-none font-mono text-sm leading-relaxed"
            placeholder="Extracted text will appear here..."
          />
        ) : (
          <div className="h-full flex items-center justify-center p-8 text-gray-400">
            <div className="text-center">
              <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Upload an image to extract text</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
