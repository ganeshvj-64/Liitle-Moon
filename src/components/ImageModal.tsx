import React, { useState } from 'react';
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Heart, Download, Share2, X, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

interface ImageModalProps {
  isOpen: boolean;
  onClose: () => void;
  image: string;
  caption: string;
  description: string;
  story?: string;
}

const ImageModal: React.FC<ImageModalProps> = ({
  isOpen,
  onClose,
  image,
  caption,
  description,
  story
}) => {
  const [hearts, setHearts] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [showStory, setShowStory] = useState(false);

  const addHeart = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    const newHeart = {
      id: Date.now(),
      x,
      y
    };

    setHearts(prev => [...prev, newHeart]);

    setTimeout(() => {
      setHearts(prev => prev.filter(heart => heart.id !== newHeart.id));
    }, 2000);
  };

  const downloadImage = () => {
    const link = document.createElement('a');
    link.href = image;
    link.download = `Memory-${caption.replace(/\s+/g, '_')}.jpg`;
    link.click();
    toast("📸 Memory downloaded! Keep this moment forever!");
  };

  const shareMemory = () => {
    const isMobile = /android|iphone|ipad|ipod/i.test(navigator.userAgent);

    // Step 1: Download the image
    const link = document.createElement('a');
    link.href = image;
    link.download = `Memory-${caption.replace(/\s+/g, '_')}.jpg`;
    link.click();

    // Step 2: Show instructions
    if (isMobile) {
      toast("✅ Image downloaded! Open Instagram → Add to Story or Post → Select this image.");
      setTimeout(() => {
        window.location.href = 'instagram://';
      }, 1500);
    } else {
      toast("📥 Image downloaded! You can now upload it manually to Instagram.");
      window.open('https://instagram.com', '_blank');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl w-full h-[90vh] p-0 overflow-hidden">
        <DialogTitle className="sr-only">Memory: {caption}</DialogTitle>
        
        <div className="relative w-full h-full bg-gradient-to-br from-rose-light via-pink-soft to-gold-light">
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur-sm hover:bg-background"
          >
            <X className="w-4 h-4" />
          </Button>

          {/* Main image container */}
          <div 
            className="relative w-full h-2/3 cursor-pointer overflow-hidden"
            onClick={addHeart}
          >
            <img
              src={image}
              alt={caption}
              className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
            />
            
            {/* Floating hearts */}
            {hearts.map((heart) => (
              <Heart
                key={heart.id}
                className="absolute w-8 h-8 text-primary float-heart pointer-events-none z-10"
                style={{
                  left: `${heart.x}%`,
                  top: `${heart.y}%`,
                }}
              />
            ))}

            <div className="absolute inset-0 bg-gradient-to-t from-background/20 via-transparent to-transparent pointer-events-none" />
            <Sparkles className="absolute top-4 left-4 w-6 h-6 text-gold-medium animate-pulse" />
            <Sparkles className="absolute top-8 right-8 w-4 h-4 text-primary animate-spin" />
            <Sparkles className="absolute bottom-8 left-8 w-5 h-5 text-rose-medium animate-bounce" />
          </div>

          {/* Content section */}
          <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-background via-background/95 to-transparent p-6">
            <div className="space-y-4 h-full overflow-y-auto">
              <div className="space-y-2">
                <h3 className="font-handwritten text-2xl font-bold text-primary">
                  {caption}
                </h3>
                <p className="font-playful text-muted-foreground">
                  {description}
                </p>
              </div>

              {story && (
                <div className="space-y-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowStory(!showStory)}
                    className="p-0 h-auto font-playful text-primary hover:text-primary/80"
                  >
                    {showStory ? '📖 Hide Story' : '📖 Read Story'}
                  </Button>
                  
                  {showStory && (
                    <div className="bg-card/50 backdrop-blur-sm rounded-lg p-3 animate-fade-in">
                      <p className="font-playful text-sm text-card-foreground leading-relaxed">
                        {story}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Action buttons */}
              <div className="flex gap-2 pt-2">
                <Button
                  onClick={downloadImage}
                  size="sm"
                  className="love-button flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download
                </Button>

                <Button
                  onClick={shareMemory}
                  variant="outline"
                  size="sm"
                  className="flex items-center gap-2 border-primary/30 hover:bg-primary/10"
                >
                  <Share2 className="w-4 h-4" />
                  Share
                </Button>

                <Button
                  onClick={() =>
                    addHeart({
                      currentTarget: {
                        getBoundingClientRect: () => ({ left: 0, top: 0, width: 100, height: 100 })
                      },
                      clientX: 50,
                      clientY: 50
                    } as any)
                  }
                  variant="ghost"
                  size="sm"
                  className="flex items-center gap-2 text-primary hover:text-primary/80 hover:bg-primary/10"
                >
                  <Heart className="w-4 h-4" />
                  Love it!
                </Button>
              </div>

              <p className="text-xs text-muted-foreground font-playful">
                💡 Click on the image to add love hearts!
              </p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ImageModal;
