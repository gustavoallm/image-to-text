import { Upload, X } from "lucide-react";
import React, { useCallback, useState } from "react";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  selectedImage: string | null;
  onClearImage: () => void;
  isProcessing: boolean;
}

export const ImageUpload: React.FC<ImageUploadProps> = ({
  onImageSelect,
  selectedImage,
  onClearImage,
  isProcessing,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const files = e.dataTransfer.files;
      if (files.length > 0) {
        const file = files[0];
        if (file.type.startsWith("image/")) {
          onImageSelect(file);
        }
      }
    },
    [onImageSelect]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const files = e.target.files;
      if (files && files.length > 0) {
        onImageSelect(files[0]);
      }
    },
    [onImageSelect]
  );

  return (
    <div className="h-full flex flex-col">
      {!selectedImage ? (
        <div
          className={`flex-1 border-2 border-dashed rounded-lg transition-all ${
            isDragging ? "border-primary/50 bg-primary/5" : "border-border hover:border-primary/50"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <label className="flex flex-col items-center justify-center h-full cursor-pointer p-8">
            <Upload className={`w-12 h-12 mb-4 ${isDragging ? "text-primary" : "text-muted-foreground"}`} />
            <span className="text-lg font-medium text-primary mb-2">Drop your image here</span>
            <span className="text-sm text-muted-foreground mb-4">or click to browse</span>
            <span className="text-xs text-muted-foreground/70">Supports JPG, PNG, GIF, WebP</span>
            <input type="file" accept="image/*" onChange={handleFileSelect} className="hidden" />
          </label>
        </div>
      ) : (
        <div className="flex-1 relative min-h-0">
          <div className="absolute inset-0 flex items-center justify-center p-2">
            <img
              src={selectedImage}
              alt="Selected for OCR"
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </div>
          <button
            onClick={onClearImage}
            disabled={isProcessing}
            className="absolute top-2 right-2 p-1 rounded-full bg-background/80 hover:bg-background border border-border z-10 disabled:opacity-50"
          >
            <X className="w-4 h-4 text-primary" />
          </button>
        </div>
      )}
    </div>
  );
};
