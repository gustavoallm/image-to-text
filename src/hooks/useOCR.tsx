import { useState, useCallback } from 'react';
import { createWorker } from 'tesseract.js';

interface OCRState {
  extractedText: string;
  isProcessing: boolean;
  progress: number;
  error: string | null;
}

export const useOCR = () => {
  const [state, setState] = useState<OCRState>({
    extractedText: '',
    isProcessing: false,
    progress: 0,
    error: null
  });

  const processImage = useCallback(async (imageFile: File) => {
    setState({
      extractedText: '',
      isProcessing: true,
      progress: 0,
      error: null
    });

    try {
      const worker = await createWorker('eng');
      
      // Set up progress tracking
      worker.setParameters({
        logger: (m) => {
          if (m.status === 'recognizing text') {
            setState(prev => ({
              ...prev,
              progress: Math.round(m.progress * 100)
            }));
          }
        }
      });

      const { data: { text } } = await worker.recognize(imageFile);
      await worker.terminate();

      setState({
        extractedText: text.trim(),
        isProcessing: false,
        progress: 100,
        error: null
      });
    } catch (error) {
      setState({
        extractedText: '',
        isProcessing: false,
        progress: 0,
        error: error instanceof Error ? error.message : 'An error occurred during text extraction'
      });
    }
  }, []);

  const reset = useCallback(() => {
    setState({
      extractedText: '',
      isProcessing: false,
      progress: 0,
      error: null
    });
  }, []);

  return {
    ...state,
    processImage,
    reset
  };
};