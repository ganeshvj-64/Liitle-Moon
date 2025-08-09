import React, { useState, useEffect } from 'react';
import { Heart, MapPin, Clock } from 'lucide-react';

const MissingTag: React.FC = () => {
  const [heartCount, setHeartCount] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState<Array<{ id: number; left: number }>>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newHeart = { id: Date.now(), left: Math.random() * 100 };
      setFloatingHearts(prev => [...prev, newHeart]);

      setTimeout(() => {
        setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
      }, 3000);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  const addMoreLove = () => {
    setHeartCount(prev => prev + 1);

    const newHeart = { id: Date.now(), left: Math.random() * 100 };
    setFloatingHearts(prev => [...prev, newHeart]);

    setTimeout(() => {
      setFloatingHearts(prev => prev.filter(h => h.id !== newHeart.id));
    }, 3000);
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-rose-50 via-pink-100 to-rose-200 overflow-hidden px-4 py-8">
      {/* Floating hearts */}
      {floatingHearts.map((heart) => (
        <Heart
          key={heart.id}
          className="absolute w-5 h-5 text-rose-400 opacity-60 animate-float"
          style={{ left: `${heart.left}%`, top: '90%' }}
        />
      ))}

      {/* Blurred overlay */}
      <div className="absolute inset-0 bg-white/30 backdrop-blur-sm pointer-events-none" />

      {/* Card */}
      <div className="relative bg-white/80 rounded-xl shadow-lg border border-rose-200 p-6 md:p-10 max-w-xl w-full z-10 backdrop-blur-lg transition-all duration-300 ease-in-out">
        <div 
          className="cursor-pointer transform transition-transform hover:scale-105 active:scale-95"
          onClick={addMoreLove}
        >
          <div className="flex items-center justify-center space-x-3 mb-4">
            <MapPin className="w-6 h-6 text-rose-600 animate-bounce" />
            <span className="text-xl md:text-2xl font-bold text-rose-800 text-center">Missing You So Much, Nathakaari</span>
            <Heart className="w-6 h-6 text-rose-600 animate-pulse" />
          </div>

          <div className="space-y-4 text-center text-base">
            <div className="flex items-center justify-center space-x-2 text-rose-700">
              <Clock className="w-4 h-4" />
              <span className="font-handwritten text-lg">Every heartbeat whispers your name</span>
            </div>

            <p className="text-rose-900 font-medium leading-relaxed">
              The miles between us feel like oceans, but my love for you crosses every distance. 
              Each day without your laughter feels incomplete, each moment without your smile feels empty.
              You are my sunshine on cloudy days, my strength when I feel weak.
            </p>

            <p className="text-primary font-semibold font-handwritten text-lg">
              💕 No distance can diminish the love in my heart for you 💕
            </p>

            <p className="text-muted-foreground text-sm">
              I wish I could wrap you in the biggest hug right now and tell you how much you mean to me.
              Until we meet again, know that you're always in my thoughts and prayers. I love you more than words can express, my dear sister.
            </p>
          </div>

          {/* Love Counter */}
          {heartCount > 0 && (
            <div className="absolute -top-3 -right-3 bg-rose-600 text-white text-xs w-7 h-7 rounded-full flex items-center justify-center animate-bounce font-bold">
              {heartCount}
            </div>
          )}
        </div>

        {/* Footer / Interactive Message */}
        <div className="text-center mt-6 space-y-3">
          <p className="font-handwritten text-xl text-rose-700">
            🌟 Your presence is a gift, your absence a reminder of how precious you are 🌟
          </p>
          <p className="text-sm md:text-base text-rose-800 bg-gradient-to-r from-pink-200 to-rose-100 p-3 rounded-lg shadow-sm">
            Click to send waves of love across the miles! Each click carries a piece of my heart to you 💖
          </p>
          <div className="bg-gradient-to-r from-rose-100 to-white p-4 rounded-xl border border-rose-200 shadow-inner">
            <p className="font-handwritten text-lg text-rose-700">
              Until we meet again, you live in my heart always ✨
            </p>
          </div>
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes float {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0;
          }
          30% {
            opacity: 0.6;
          }
          100% {
            transform: translateY(-200px) scale(1.5);
            opacity: 0;
          }
        }

        .animate-float {
          animation: float 3s ease-in-out forwards;
        }
      `}</style>
    </div>
  );
};

export default MissingTag;
