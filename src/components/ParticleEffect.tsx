import React, { useEffect, useState } from 'react';
import { Heart, Sparkles, Star } from 'lucide-react';

interface Particle {
  id: number;
  type: 'heart' | 'sparkle' | 'star';
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

const ParticleEffect = () => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Create random particles
    const newParticles: Particle[] = [];
    for (let i = 0; i < 15; i++) {
      newParticles.push({
        id: i,
        type: ['heart', 'sparkle', 'star'][Math.floor(Math.random() * 3)] as 'heart' | 'sparkle' | 'star',
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 8 + 4, // 4-12px
        delay: Math.random() * 2000, // 0-2s delay
        duration: Math.random() * 3000 + 2000, // 2-5s duration
      });
    }
    setParticles(newParticles);
  }, []);

  const getParticleIcon = (type: string, size: number) => {
    const iconProps = {
      className: `absolute text-primary animate-[heartPop_2s_ease-out_infinite] opacity-80`,
      style: { width: `${size}px`, height: `${size}px` }
    };

    switch (type) {
      case 'heart':
        return <Heart {...iconProps} className={`${iconProps.className} text-rose-medium`} />;
      case 'sparkle':
        return <Sparkles {...iconProps} className={`${iconProps.className} text-gold-medium`} />;
      case 'star':
        return <Star {...iconProps} className={`${iconProps.className} text-primary`} />;
      default:
        return <Heart {...iconProps} />;
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-[floatHeart_4s_ease-out_infinite]"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}ms`,
            animationDuration: `${particle.duration}ms`,
          }}
        >
          {getParticleIcon(particle.type, particle.size)}
        </div>
      ))}
      
      {/* Special celebration emojis */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
        <div className="text-6xl animate-[heartPop_1s_ease-out] animation-delay-500">
          💖
        </div>
      </div>
      
      <div className="absolute top-1/3 left-1/4 transform -translate-x-1/2 -translate-y-1/2">
        <div className="text-4xl animate-[floatHeart_2s_ease-out] animation-delay-1000">
          💕
        </div>
      </div>
      
      <div className="absolute bottom-1/3 right-1/4 transform translate-x-1/2 translate-y-1/2">
        <div className="text-5xl animate-[heartPop_1.5s_ease-out] animation-delay-1500">
          ✨
        </div>
      </div>
      
      <div className="absolute top-1/4 right-1/3 transform translate-x-1/2 -translate-y-1/2">
        <div className="text-3xl animate-[floatHeart_3s_ease-out] animation-delay-2000">
          🌟
        </div>
      </div>
    </div>
  );
};

export default ParticleEffect;