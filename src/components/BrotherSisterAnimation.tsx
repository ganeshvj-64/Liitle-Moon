import React, { useState, useEffect } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

const BrotherSisterAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false);
  const [showHearts, setShowHearts] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsAnimating(true), 500);
    const heartsTimer = setTimeout(() => setShowHearts(true), 3000);

    return () => {
      clearTimeout(timer);
      clearTimeout(heartsTimer);
    };
  }, []);

  return (
    <div className="relative h-[28rem] sm:h-[32rem] bg-gradient-to-r from-rose-light via-pink-soft to-gold-light rounded-3xl border border-primary/20 shadow-[var(--shadow-warm)] overflow-hidden px-2">
      {/* Decorative background glow */}
     {/* Title */}
<div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-30 text-center px-4">
  <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full border border-white/30 shadow-[0_0_10px_rgba(255,192,203,0.3)] animate-fade-in">
    <h2 className="font-handwritten text-xl sm:text-2xl md:text-3xl font-bold text-primary drop-shadow whitespace-nowrap">
      Two Souls, One Bond 💕
    </h2>
  </div>
</div>


      {/* Brother */}
<div
  className={`absolute top-1/2 transform -translate-y-1/2 transition-all duration-1000 ease-out z-20 ${
    isAnimating ? 'left-[25%] -translate-x-1/2' : '-left-24 opacity-0'
  }`}
>
  <div className="relative group">
    {/* Glow ring */}
    <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-md animate-ping z-[-1]" />
    
    {/* Avatar Circle */}
    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-tr from-blue-500 via-blue-400 to-blue-600 rounded-full border-[3px] border-white flex items-center justify-center shadow-[0_0_12px_rgba(59,130,246,0.5)] transition-transform duration-300 group-hover:scale-105">
      <span className="text-3xl sm:text-4xl animate-pulse-slow">🌝</span>
    </div>

    {/* Label */}
    <div className="mt-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs sm:text-sm font-bold shadow-sm text-center font-playful">
      Big Moon
    </div>
  </div>
</div>

{/* Sister */}
<div
  className={`absolute top-1/2 transform -translate-y-1/2 transition-all duration-1000 ease-out z-20 ${
    isAnimating ? 'right-[25%] translate-x-1/2' : '-right-24 opacity-0'
  }`}
>
  <div className="relative group">
    {/* Glow ring */}
    <div className="absolute inset-0 rounded-full bg-pink-500/20 blur-md animate-ping z-[-1]" />
    
    {/* Avatar Circle */}
    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-tr from-pink-500 via-pink-400 to-pink-600 rounded-full border-[3px] border-white flex items-center justify-center shadow-[0_0_12px_rgba(244,114,182,0.5)] transition-transform duration-300 group-hover:scale-105">
      <span className="text-3xl sm:text-4xl animate-pulse-slow">🌛</span>
    </div>

    {/* Label */}
    <div className="mt-2 px-3 py-1 rounded-full bg-pink-100 text-pink-700 text-xs sm:text-sm font-bold shadow-sm text-center font-playful">
      Little Moon
    </div>
  </div>
</div>

      {/* Connection heart */}
      {isAnimating && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 animate-[heartPop_2s_ease-out_infinite]">
          <Heart className="w-8 h-8 sm:w-10 sm:h-10 text-rose-500 drop-shadow" />
        </div>
      )}

      {/* Floating hearts + sparkles */}
      {showHearts && (
        <>
          {[...Array(6)].map((_, index) => (
            <Heart
              key={`heart-${index}`}
              className="absolute w-3 h-3 text-rose-400/60 floating-heart"
              style={{
                left: `${35 + Math.random() * 30}%`,
                top: `${30 + Math.random() * 40}%`,
                animationDelay: `${index * 150}ms`,
              }}
            />
          ))}
          {[...Array(4)].map((_, index) => (
            <Sparkles
              key={`spark-${index}`}
              className="absolute w-2.5 h-2.5 text-gold-medium/70 floating-heart"
              style={{
                left: `${30 + Math.random() * 40}%`,
                top: `${25 + Math.random() * 40}%`,
                animationDelay: `${index * 200 + 1000}ms`,
              }}
            />
          ))}
          {[...Array(3)].map((_, index) => (
            <Star
              key={`star-${index}`}
              className="absolute w-2.5 h-2.5 text-yellow-300/70 floating-heart"
              style={{
                left: `${25 + Math.random() * 50}%`,
                top: `${20 + Math.random() * 50}%`,
                animationDelay: `${index * 250 + 1500}ms`,
              }}
            />
          ))}
        </>
      )}

      {/* Love quote banner */}
{showHearts && (
  <div className="absolute bottom-5 left-1/2 transform -translate-x-1/2 z-30 animate-fade-in px-3 w-full max-w-[90%]">
    <div className="relative rounded-full overflow-hidden bg-white/20 backdrop-blur-md border border-white/30 shadow-[0_0_12px_rgba(255,192,203,0.4)] px-6 py-2 sm:px-8 sm:py-2.5 flex justify-center items-center">

      {/* Glowing ring */}
      <div className="absolute inset-0 rounded-full border-[1.5px] border-pink-300/40 animate-pulse pointer-events-none" />

      {/* Text */}
      <p className="font-handwritten text-base sm:text-lg text-rose-600 font-bold whitespace-nowrap">
        Forever Connected by Love 💞
      </p>
    </div>
  </div>
)}

    </div>
  );
};

export default BrotherSisterAnimation;
