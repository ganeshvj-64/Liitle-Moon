import React, { useState } from 'react';
import { Heart, Gift, Sparkles } from 'lucide-react';
import rakhiDecoration from '@/assets/rakhi-decoration.png';
import ScratchCard from './ScratchCard';

const VirtualRakhiTying = () => {
  const [isRakhiTied, setIsRakhiTied] = useState(false);
  const [showSparkles, setShowSparkles] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [showGifts, setShowGifts] = useState(false);

  const handleTieRakhi = () => {
    setIsAnimating(true);
    
    // Multi-stage animation for realistic tying
    setTimeout(() => {
      setIsRakhiTied(true);
      setShowSparkles(true);
    }, 300);
    
    // Reset sparkles and animation state
    setTimeout(() => {
      setShowSparkles(false);
      setIsAnimating(false);
    }, 2000);
  };

  const resetRakhi = () => {
    setIsRakhiTied(false);
    setShowSparkles(false);
    setIsAnimating(false);
    setShowGifts(false);
  };

  const handleGetGifts = () => {
    setShowGifts(true);
  };

  return (
    <div className="rakhi-card text-center">
      <h2 className="font-handwritten text-4xl font-bold text-primary mb-6">
        Virtual Rakhi Tying
      </h2>
      
      <div className="relative inline-block mb-8">
        {/* Wrist illustration */}
        <div className="w-48 h-32 bg-gradient-to-r from-rose-light to-pink-soft rounded-full mx-auto mb-4 relative overflow-hidden shadow-inner">
          {/* Wrist pattern */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-rose-medium/20 to-transparent"></div>
          
          {/* Hand movement animation for realistic tying */}
          {isAnimating && (
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-rose-medium/10 animate-pulse"></div>
          )}
          
          {/* Rakhi on wrist */}
          <div 
            className={`absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 transition-all duration-1000 ${
              isAnimating ? 'animate-bounce scale-90 opacity-80' : 
              isRakhiTied ? 'rakhi-tied scale-100 opacity-100' : 'scale-75 opacity-60'
            }`}
          >
            <img 
              src={rakhiDecoration} 
              alt="Beautiful decorative rakhi" 
              className={`scale-90 drop-shadow-lg transition-all duration-800 ${
                isAnimating ? 'animate-spin-slow' : ''
              }`}
            />
            
            {/* Binding thread animation */}
            {isAnimating && (
              <div className="absolute inset-0 border-2 border-gold-medium rounded-full animate-ping"></div>
            )}
          </div>
          
          {/* Enhanced sparkle effects */}
          {showSparkles && (
            <>
              <div className="absolute top-2 left-4 w-3 h-3 bg-gold-medium rounded-full sparkle">
                <Sparkles className="w-2 h-2 text-gold-deep animate-spin" />
              </div>
              <div className="absolute top-6 right-6 w-2 h-2 bg-primary rounded-full sparkle animation-delay-300"></div>
              <div className="absolute bottom-4 left-8 w-4 h-4 bg-gold-light rounded-full sparkle animation-delay-600">
                <Heart className="w-3 h-3 text-rose-deep animate-pulse" />
              </div>
              <div className="absolute bottom-2 right-4 w-2 h-2 bg-rose-medium rounded-full sparkle animation-delay-900"></div>
              <div className="absolute top-1/2 left-2 w-2 h-2 bg-gold-deep rounded-full sparkle animation-delay-1200"></div>
              <div className="absolute top-1/2 right-2 w-3 h-3 bg-primary rounded-full sparkle animation-delay-1500"></div>
            </>
          )}
        </div>
        
        {/* Floating hearts */}
        <Heart className="absolute -top-2 -right-2 w-6 h-6 text-primary floating-heart" />
        <Heart className="absolute -bottom-2 -left-2 w-4 h-4 text-rose-medium floating-heart animation-delay-1000" />
      </div>
      
      <div className="space-y-4">
        {!isRakhiTied ? (
          <button 
            onClick={handleTieRakhi}
            className="love-button text-lg font-playful"
          >
            🎀 Click to Tie Rakhi 🎀
          </button>
        ) : (
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-gold-light to-rose-light p-4 rounded-xl">
              <p className="font-handwritten text-2xl text-primary">
                Rakhi Tied with Love! 💕
              </p>
              <p className="text-muted-foreground mt-2">
                May this bond of love protect you always, dear sister!
              </p>
            </div>
            
            {/* Gift Section - Only visible after rakhi is tied */}
            <div className="bg-gradient-to-r from-primary/10 to-gold-medium/10 p-6 rounded-xl border border-primary/20">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <Gift className="w-8 h-8 text-primary animate-bounce" />
                <h3 className="font-handwritten text-2xl text-primary">
                  Get Your Gifts from Your Brother
                </h3>
                <Gift className="w-8 h-8 text-gold-medium animate-bounce animation-delay-300" />
              </div>
              
              {!showGifts ? (
                <button 
                  onClick={handleGetGifts}
                  className="love-button w-full text-lg font-playful"
                >
                  🎁 Click to Receive Your Gifts! 🎁
                </button>
              ) : (
                <div className="space-y-4 text-center">
                  {/* Scratchable Gift */}
                  <div className="relative mx-auto w-48 h-32">
                    <ScratchCard onReveal={() => console.log('Gift revealed!')}>
                      <div className="w-full h-full bg-gradient-to-br from-rose-light via-pink-soft to-gold-light rounded-2xl overflow-hidden shadow-lg">
                        {/* Gift Background Image */}
                        <div className="absolute inset-0 bg-gradient-to-br from-rose-light via-pink-soft to-gold-light"></div>
                        
                        {/* Cute Gift Illustration */}
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="relative">
                            <div className="w-20 h-20 bg-gradient-to-br from-primary to-primary-glow rounded-xl shadow-lg transform rotate-3 animate-pulse">
                              <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-3xl">🎁</span>
                              </div>
                              {/* Gift ribbon */}
                              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-full bg-gold-medium"></div>
                              <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-2 bg-gold-medium"></div>
                            </div>
                          </div>
                        </div>
                        
                        {/* Floating Hearts Overlay */}
                        <Heart className="absolute top-2 left-4 w-4 h-4 text-rose-medium floating-heart opacity-80" />
                        <Heart className="absolute top-4 right-6 w-3 h-3 text-primary floating-heart animation-delay-500 opacity-70" />
                        <Heart className="absolute bottom-3 left-6 w-5 h-5 text-gold-medium floating-heart animation-delay-1000 opacity-60" />
                        <Heart className="absolute bottom-4 right-4 w-3 h-3 text-rose-deep floating-heart animation-delay-1500 opacity-80" />
                        
                        {/* Sparkle Effects */}
                        <Sparkles className="absolute top-3 left-1/2 w-3 h-3 text-gold-light animate-spin opacity-90" />
                        <Sparkles className="absolute bottom-5 right-8 w-4 h-4 text-primary animate-pulse opacity-80" />
                        
                        {/* Cute Border Glow */}
                        <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl animate-pulse"></div>
                      </div>
                    </ScratchCard>
                  </div>
                  
                  <div className="space-y-2">
                    <p className="font-handwritten text-xl text-primary">
                      Your Special Gift Package! 💕
                    </p>
                    <p className="font-playful text-sm text-muted-foreground">
                      Filled with love, sweets, hugs, and endless blessings from your brother
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            <button 
              onClick={resetRakhi}
              className="love-button text-sm"
            >
              Tie Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default VirtualRakhiTying;