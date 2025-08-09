import React, { useRef, useEffect, useState } from 'react';
import { Download, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import myGiftImage from '@/assets/WhatsApp Image 2025-08-07 at 06.58.38_c5f374cc.jpg'; // ✅ Import your image

interface ScratchCardProps {
  children: React.ReactNode;
  onReveal?: () => void;
  scratchPercentage?: number;
}

const ScratchCard: React.FC<ScratchCardProps> = ({ 
  children, 
  onReveal, 
  scratchPercentage = 70 
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const [heartAnimations, setHeartAnimations] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [scratchedPercentage, setScratchedPercentage] = useState(0);
  const imageDataRef = useRef<ImageData | null>(null);

  useEffect(() => {
    if (!canvasRef.current || !containerRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const container = containerRef.current;
    const rect = container.getBoundingClientRect();
    
    canvas.width = rect.width;
    canvas.height = rect.height;

    // Create scratch surface
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add beautiful scratch overlay
    const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    gradient.addColorStop(0, 'hsl(340, 85%, 75%)');
    gradient.addColorStop(0.5, 'hsl(45, 90%, 70%)');
    gradient.addColorStop(1, 'hsl(320, 70%, 85%)');
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Add scratch text
    ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.font = 'bold 18px Kalam';
    ctx.textAlign = 'center';
    ctx.fillText('💝 Scratch to Reveal Gift! 💝', canvas.width / 2, canvas.height / 2);

    ctx.globalCompositeOperation = 'destination-out';
  }, []);

  const scratch = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || isRevealed) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    let clientX: number, clientY: number;

    if ('touches' in e) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }

    const x = clientX - rect.left;
    const y = clientY - rect.top;

    ctx.beginPath();
    ctx.arc(x, y, 25, 0, 2 * Math.PI);
    ctx.fill();

    checkScratchCompletion();
  };

  const checkScratchCompletion = () => {
    if (!canvasRef.current || isRevealed) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (!imageDataRef.current) {
      imageDataRef.current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    }

    const currentImageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const totalPixels = currentImageData.data.length / 4;
    let transparentPixels = 0;

    for (let i = 3; i < currentImageData.data.length; i += 4) {
      if (currentImageData.data[i] === 0) {
        transparentPixels++;
      }
    }

    const percentage = (transparentPixels / totalPixels) * 100;
    setScratchedPercentage(percentage);

    if (percentage >= scratchPercentage && !isRevealed) {
      setIsRevealed(true);
      triggerHeartAnimation();
      onReveal?.();
      toast("🎉 Gift revealed! Your brother's love is overflowing!");
    }
  };

  const triggerHeartAnimation = () => {
    const heartCount = 12;
    const newHearts: Array<{ id: number; x: number; y: number }> = [];

    for (let i = 0; i < heartCount; i++) {
      newHearts.push({
        id: Date.now() + i,
        x: Math.random() * 100,
        y: Math.random() * 100,
      });
    }

    setHeartAnimations(newHearts);

    // Clear hearts after animation
    setTimeout(() => {
      setHeartAnimations([]);
    }, 2000);
  };

  // ✅ Replace with actual image download logic
  const downloadGift = () => {
    const link = document.createElement('a');
    link.href = myGiftImage; // from import
    link.download = 'rakhi-gift-from-brother.jpg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast("🎁 Gift downloaded! Keep this love forever!");
  };

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-full overflow-hidden rounded-2xl"
    >
      {/* Gift content underneath */}
      <div className={`absolute inset-0 transition-all duration-1000 ${isRevealed ? 'scale-105' : 'scale-100'}`}>
        {children}
      </div>

      {/* Scratch canvas overlay */}
      {!isRevealed && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 cursor-pointer touch-none"
          onMouseMove={(e) => e.buttons === 1 && scratch(e)}
          onTouchMove={scratch}
          onMouseDown={scratch}
          onTouchStart={scratch}
        />
      )}

      {/* Heart animations */}
      {heartAnimations.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute w-6 h-6 text-primary heart-pop pointer-events-none"
          style={{
            left: `${heart.x}%`,
            top: `${heart.y}%`,
          }}
        />
      ))}

      {/* Download button when revealed */}
      {isRevealed && (
        <div className="absolute bottom-4 right-4 animate-bounce">
          <Button
            onClick={downloadGift}
            size="sm"
            className="love-button flex items-center gap-2"
          >
            <Download className="w-4 h-4" />
            💕 Download
          </Button>
        </div>
      )}

      {/* Progress indicator */}
      {!isRevealed && scratchedPercentage > 0 && (
        <div className="absolute bottom-4 left-4 bg-background/80 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="text-sm font-playful text-primary">
            {Math.round(scratchedPercentage)}% scratched ✨
          </span>
        </div>
      )}
    </div>
  );
};

export default ScratchCard;
