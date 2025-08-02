import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useHostTheme } from "@/hooks/useHostTheme";
import { FileText, Image, RotateCcw, Zap } from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import { ImageUpload } from "./components/ImageUpload";
import { TextOutput } from "./components/TextOutput";
import { useOCR } from "./hooks/useOCR";

function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const { extractedText, isProcessing, progress, error, processImage, reset } = useOCR();
  const theme = useHostTheme();

  const handleImageSelect = useCallback(
    (file: File) => {
      const imageUrl = URL.createObjectURL(file);
      setSelectedImage(imageUrl);
      processImage(file);
    },
    [processImage]
  );

  const handleClearImage = useCallback(() => {
    if (selectedImage) {
      URL.revokeObjectURL(selectedImage);
    }
    setSelectedImage(null);
    reset();
  }, [selectedImage, reset]);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(
      theme === "system"
        ? window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : theme
    );
  }, [theme]);

  return (
    <div className="min-h-screen bg-muted text-primary flex flex-col items-center justify-center">
      <div className="w-full max-w-7xl px-2 py-2">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-2 gap-2">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg">
              <Zap className="w-6 h-6 text-secondary" />
            </div>
            <h1 className="text-2xl font-bold text-primary">OCR Text Extractor</h1>
          </div>
          <div className="flex items-center gap-2">
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-2 py-1 text-xs"
            >
              <Image className="w-3 h-3 mr-1" />
              Image Input
            </Badge>
            <Badge
              variant="secondary"
              className="bg-primary/10 text-primary border-primary/20 px-2 py-1 text-xs"
            >
              <FileText className="w-3 h-3 mr-1" />
              Text Output
            </Badge>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mb-2 text-center md:text-left">
          Extract text from images with ease.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image Upload Section */}
          <div className="h-[calc(100vh-12rem)]">
            <div className="bg-card rounded-lg shadow-lg h-full flex flex-col">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-primary">Image Input</h2>
              </div>
              <div className="flex-1 p-4 flex flex-col">
                <ImageUpload
                  onImageSelect={handleImageSelect}
                  selectedImage={selectedImage}
                  onClearImage={handleClearImage}
                  isProcessing={isProcessing}
                />
              </div>
              <div className="p-4 border-t">
                <Button
                  onClick={handleClearImage}
                  variant="outline"
                  disabled={!selectedImage}
                  className="w-full border-border hover:border-primary hover:text-primary text-xs py-2"
                >
                  <RotateCcw className="w-3 h-3 mr-1" />
                  Reset
                </Button>
              </div>
            </div>
          </div>

          {/* Text Output Section */}
          <div className="h-[calc(100vh-12rem)]">
            <div className="bg-card rounded-lg shadow-lg h-full flex flex-col">
              <div className="p-4 border-b">
                <h2 className="text-lg font-semibold text-primary">Extracted Text</h2>
              </div>
              <div className="flex-1 p-4">
                <TextOutput
                  extractedText={extractedText}
                  isProcessing={isProcessing}
                  progress={progress}
                  error={error}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
