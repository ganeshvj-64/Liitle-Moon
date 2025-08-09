import React, { useState, useRef, useEffect } from 'react';
import { Music, Heart, Sparkles, Play, Pause } from 'lucide-react';
import ParticleEffect from './ParticleEffect';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [showParticles, setShowParticles] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handlePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
    setShowParticles(true);
    
    // Hide particles after 5 seconds
    setTimeout(() => {
      setShowParticles(false);
    }, 5000);
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.addEventListener('ended', handleAudioEnd);
      return () => audio.removeEventListener('ended', handleAudioEnd);
    }
  }, []);

  return (
    <>
      <div className="relative mb-8">
        <div 
          className="music-tag cursor-pointer group"
          onClick={handlePlay}
        >
          <div className="flex items-center justify-center space-x-3 p-6 bg-gradient-to-r from-rose-medium to-gold-medium rounded-2xl shadow-[var(--shadow-glow)] transition-[var(--transition-bounce)] hover:scale-105 active:scale-95">
            <Music className="w-6 h-6 text-primary-foreground animate-bounce" />
            <div className="text-center">
              <p className="font-playful text-xl font-bold text-primary-foreground">
                Special 𝄞 for My Sister 
              </p>
              <p className="font-playful text-sm text-primary-foreground/90">
                By Your Annnnnaaa - Click to Play ✨
              </p>
            </div>
            {isPlaying ? (
              <Pause className="w-6 h-6 text-primary-foreground animate-pulse" />
            ) : (
              <Play className="w-6 h-6 text-primary-foreground group-hover:animate-pulse" />
            )}
          </div>
          
          {/* Floating decorative elements */}
          <Heart className="absolute -top-2 -left-2 w-4 h-4 text-rose-deep floating-heart" />
          <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-gold-deep floating-heart animation-delay-500" />
          <Heart className="absolute -bottom-2 -right-2 w-4 h-4 text-rose-deep floating-heart animation-delay-1000" />
          <Sparkles className="absolute -bottom-2 -left-2 w-4 h-4 text-gold-deep floating-heart animation-delay-1500" />
        </div>
        
        {/* Hidden audio element - Using a royalty-free sample URL */}
        <audio
          ref={audioRef}
          loop={false}
          preload="metadata"
        >
          {/* Using a sample audio file - in production, replace with actual song */}
          <source src="src\assets\WhatsApp Audio 2025-08-07 at 06.46.07_16463f69.mp3" type="audio/mp3" />
          {/* Fallback for browsers that don't support the audio element */}
          Your browser does not support the audio element.
        </audio>
        
        {/* Now playing indicator */}
        {isPlaying && (
          <div className="text-center mt-4">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-rose-medium/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/30">
              <div className="flex space-x-1">
                <div className="w-1 h-4 bg-primary animate-pulse"></div>
                <div className="w-1 h-6 bg-rose-medium animate-pulse animation-delay-300"></div>
                <div className="w-1 h-4 bg-gold-medium animate-pulse animation-delay-600"></div>
              </div>
              <span className="font-playful text-sm text-primary">Now Playing: DADA-𝄞  💕</span>
            </div>
          </div>
        )}
      </div>
      
      {/* Particle effect overlay */}
      {showParticles && <ParticleEffect />}
    </>
  );
};

export default MusicPlayer;